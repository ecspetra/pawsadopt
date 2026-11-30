import type { RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import type { Prisma } from '../generated/prisma/client.ts'
import {
    getAuthUser,
    notAuthenticatedError,
} from '../middleware/authMiddleware.ts'
import type { BodyHandler } from '../types/http.ts'
import { emailTakenError } from '../utils/accountErrors.ts'
import {
    clearAuthCookie,
    issueAuthToken,
    readAuthToken,
    verifyAuthToken,
} from '../utils/authToken.ts'
import { verifyGoogleAuthCode } from '../utils/googleAuth.ts'
import { HttpError } from '../utils/httpError.ts'
import { sendMail } from '../utils/mailer.ts'
import {
    buildTokenLink,
    createOneTimeToken,
    hashOneTimeToken,
} from '../utils/oneTimeTokens.ts'
import {
    assertCurrentPassword,
    hashPassword,
    verifyPassword,
} from '../utils/password.ts'
import { PrismaErrorCode, rethrowPrismaError } from '../utils/prismaErrors.ts'
import { sendSuccess } from '../utils/response.ts'
import { revokeAuthToken } from '../utils/sessions.ts'
import {
    moveUpload,
    removeStoredUpload,
    removeUserTmpDir,
    requireTmpFile,
} from '../utils/uploads.ts'
import type {
    ForgotPasswordInput,
    GoogleLoginInput,
    LoginInput,
    ResetPasswordInput,
    SignupInput,
    UpdatePasswordInput,
    UpdateProfileImageInput,
    UpdateUserInput,
} from '../validators/auth.ts'
import { normalizeEmail } from '../validators/helpers.ts'

const RESET_TOKEN_TTL_MINUTES = 30
const RESET_TOKEN_TTL_MS = RESET_TOKEN_TTL_MINUTES * 60 * 1000

const sessionUserSelect = {
    id: true,
    email: true,
    isAdmin: true,
} satisfies Prisma.UserSelect

const accountUserSelect = {
    id: true,
    firstName: true,
    lastName: true,
    email: true,
    isAdmin: true,
} satisfies Prisma.UserSelect

const invalidResetLinkError = () =>
    new HttpError(400, 'Reset link is invalid or expired')

const rethrowEmailTaken = rethrowPrismaError({
    [PrismaErrorCode.UniqueConstraintFailed]: emailTakenError,
})

const createPasswordResetToken = async (userId: string): Promise<string> => {
    const { token, tokenHash } = createOneTimeToken()

    await prisma.$transaction([
        prisma.passwordResetToken.deleteMany({ where: { userId } }),
        prisma.passwordResetToken.create({
            data: {
                userId,
                tokenHash,
                expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
            },
        }),
    ])

    return token
}

const sendPasswordResetEmail = async (email: string, token: string) => {
    const link = buildTokenLink('/reset-password', token)

    await sendMail(
        email,
        'Password reset',
        `<p>To reset your password, follow <a href="${link}">this link</a>. It expires in ${RESET_TOKEN_TTL_MINUTES} minutes.</p>`,
    )
}

export const googleLogin: BodyHandler<GoogleLoginInput> = async (_req, res) => {
    const payload = await verifyGoogleAuthCode(res.locals.body.code)

    if (!payload?.email || !payload.email_verified) {
        throw new HttpError(401, 'Invalid Google token')
    }

    const email = normalizeEmail(payload.email)

    const linkedUser = await prisma.user.findUnique({
        where: { googleId: payload.sub },
        select: sessionUserSelect,
    })

    const user =
        linkedUser ??
        (await prisma.user.upsert({
            where: { email },
            update: { googleId: payload.sub },
            create: {
                email,
                googleId: payload.sub,
                firstName: payload.given_name ?? '',
                lastName: payload.family_name ?? '',
                imgSrc: payload.picture ?? '',
            },
            select: sessionUserSelect,
        }))

    issueAuthToken(res, user.id)

    sendSuccess(res, { user })
}

export const signup: BodyHandler<SignupInput> = async (_req, res) => {
    const { firstName, lastName, email, password } = res.locals.body

    const existingUser = await prisma.user.findUnique({
        where: { email },
        select: { id: true },
    })

    if (existingUser) throw emailTakenError()

    const user = await prisma.user
        .create({
            data: {
                firstName,
                lastName,
                email,
                password: await hashPassword(password),
            },
            select: accountUserSelect,
        })
        .catch(rethrowEmailTaken)

    issueAuthToken(res, user.id)

    sendSuccess(res, { user })
}

export const login: BodyHandler<LoginInput> = async (_req, res) => {
    const { email, password } = res.locals.body

    const user = await prisma.user.findUnique({
        where: { email },
        select: { ...sessionUserSelect, password: true },
    })

    const isPasswordValid = await verifyPassword(password, user?.password)

    if (!user || !isPasswordValid) {
        throw new HttpError(401, 'Invalid email or password')
    }

    const { password: _password, ...sessionUser } = user

    issueAuthToken(res, sessionUser.id)

    sendSuccess(res, { user: sessionUser })
}

export const logout: RequestHandler = async (req, res) => {
    clearAuthCookie(res)

    const token = readAuthToken(req)
    const payload = token ? verifyAuthToken(token) : null
    if (payload) await revokeAuthToken(payload)

    res.status(200).json({ status: 'success', message: 'Logged out' })
}

export const forgotPassword: BodyHandler<ForgotPasswordInput> = async (
    _req,
    res,
) => {
    const user = await prisma.user.findUnique({
        where: { email: res.locals.body.email },
        select: { id: true, email: true },
    })

    if (user) {
        const token = await createPasswordResetToken(user.id)

        sendPasswordResetEmail(user.email, token).catch((error: unknown) =>
            console.error('Failed to send reset email:', error),
        )
    }

    sendSuccess(res)
}

export const resetPassword: BodyHandler<ResetPasswordInput> = async (
    _req,
    res,
) => {
    const { token, newPassword } = res.locals.body

    const resetToken = await prisma.passwordResetToken.findUnique({
        where: { tokenHash: hashOneTimeToken(token) },
    })

    if (!resetToken || resetToken.expiresAt < new Date()) {
        throw invalidResetLinkError()
    }

    const password = await hashPassword(newPassword)

    await prisma.$transaction(async (tx) => {
        const { count } = await tx.passwordResetToken.deleteMany({
            where: { id: resetToken.id },
        })
        if (count === 0) throw invalidResetLinkError()

        await tx.passwordResetToken.deleteMany({
            where: { userId: resetToken.userId },
        })
        await tx.user.update({
            where: { id: resetToken.userId },
            data: { password, passwordChangedAt: new Date() },
        })
    })

    sendSuccess(res)
}

export const me: RequestHandler = async (req, res) => {
    const user = await prisma.user.findUnique({
        where: { id: getAuthUser(req).id },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            isAdmin: true,
            imgSrc: true,
            createdAt: true,
            password: true,
            emailChangeTokens: {
                where: { expiresAt: { gt: new Date() } },
                orderBy: { createdAt: 'desc' },
                take: 1,
                select: { newEmail: true },
            },
        },
    })

    if (!user) throw notAuthenticatedError()

    const { password, emailChangeTokens, ...profile } = user

    sendSuccess(res, {
        user: {
            ...profile,
            hasPassword: password !== null,
            pendingEmail: emailChangeTokens[0]?.newEmail ?? null,
        },
    })
}

export const updateUser: BodyHandler<UpdateUserInput> = async (req, res) => {
    const { firstName, lastName } = res.locals.body

    const user = await prisma.user.update({
        where: { id: getAuthUser(req).id },
        data: { firstName, lastName },
        select: accountUserSelect,
    })

    sendSuccess(res, { user })
}

export const updatePassword: BodyHandler<UpdatePasswordInput> = async (
    req,
    res,
) => {
    const userId = getAuthUser(req).id
    const { currentPassword, newPassword } = res.locals.body

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { password: true },
    })

    if (!user) throw notAuthenticatedError()

    await assertCurrentPassword(user.password, currentPassword)

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
            password: await hashPassword(newPassword),
            passwordChangedAt: new Date(),
        },
        select: { firstName: true, lastName: true, email: true },
    })

    issueAuthToken(res, userId)

    sendSuccess(res, { user: updatedUser })
}

export const updateProfileImage: BodyHandler<UpdateProfileImageInput> = async (
    req,
    res,
) => {
    const userId = getAuthUser(req).id
    const tmpPath = await requireTmpFile(userId, res.locals.body.imgSrc)

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { imgSrc: true },
    })

    if (!user) throw notAuthenticatedError()

    const imgSrc = await moveUpload(tmpPath, 'users')

    const updatedUser = await prisma.user
        .update({
            where: { id: userId },
            data: { imgSrc },
            select: { id: true, imgSrc: true },
        })
        .catch(async (error: unknown) => {
            await removeStoredUpload(imgSrc, 'users')
            throw error
        })

    await removeStoredUpload(user.imgSrc, 'users')

    sendSuccess(res, { user: updatedUser })
}

export const deleteUser: RequestHandler = async (req, res) => {
    const userId = getAuthUser(req).id

    const { imgSrc, ...user } = await prisma.user.delete({
        where: { id: userId },
        select: { ...accountUserSelect, imgSrc: true },
    })

    await Promise.all([
        removeStoredUpload(imgSrc, 'users'),
        removeUserTmpDir(userId),
    ])

    clearAuthCookie(res)

    sendSuccess(res, { user })
}
