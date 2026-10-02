import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.ts'
import { generateToken } from '../utils/generateToken.ts'
import type { Request, Response } from 'express'
import type {
    ForgotPasswordInput,
    LoginInput,
    ResetPasswordInput,
    SignupInput,
    UpdatePasswordSchema,
    UpdateProfileImageSchema,
    UpdateUserInput,
} from '../validators/auth.ts'
import {
    moveToUsers,
    removeFile,
    resolveTmpFile,
    USERS_DIR,
} from '../utils/uploads.ts'
import path from 'node:path'
import { sendMail } from '../utils/mailer.ts'
import crypto from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'

const INVALID_CREDENTIALS = { error: 'Invalid email or password' }
const DUMMY_HASH = bcrypt.hashSync('dummy-password', 10)
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000
const hashToken = (token: string) =>
    crypto.createHash('sha256').update(token).digest('hex')

// 'postmessage' is the redirect URI used by the popup auth-code flow of @react-oauth/google
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    'postmessage',
)

const googleLogin = async (req: Request, res: Response) => {
    const { code } = req.body as { code: string }

    const ticket = await googleClient
        .getToken(code)
        .then(({ tokens }) =>
            googleClient.verifyIdToken({
                idToken: tokens.id_token!,
                audience: process.env.GOOGLE_CLIENT_ID,
            }),
        )
        .catch(() => null)
    const payload = ticket?.getPayload()

    if (!payload?.email || !payload.email_verified) {
        return res.status(401).json({ error: 'Invalid Google token' })
    }

    const user = await prisma.user.upsert({
        where: { email: payload.email },
        update: { googleId: payload.sub },
        create: {
            email: payload.email,
            googleId: payload.sub,
            firstName: payload.given_name ?? '',
            lastName: payload.family_name ?? '',
            imgSrc: payload.picture ?? '',
        },
    })

    const token = generateToken(user.id, res)

    res.status(200).json({
        status: 'success',
        data: {
            user: { id: user.id, email: user.email, isAdmin: user.isAdmin },
            token,
        },
    })
}

const signup = async (req: Request, res: Response) => {
    const { firstName, lastName, email, password } = res.locals
        .body as SignupInput

    const isExistingUser = await prisma.user.findUnique({
        where: {
            email: email,
        },
    })

    if (isExistingUser) {
        return res.status(400).json({
            error: 'User already exists',
            issues: [
                { path: 'email', message: 'This email is already registered' },
            ],
        })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await prisma.user.create({
        data: {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hashedPassword,
        },
    })

    const token = generateToken(user.id, res)

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            },
            token,
        },
    })
}

const login = async (req: Request, res: Response) => {
    const { email, password } = res.locals.body as LoginInput

    const user = await prisma.user.findUnique({
        where: {
            email: email,
        },
    })

    const isPasswordValid = await bcrypt.compare(
        password,
        user?.password ?? DUMMY_HASH,
    )

    if (!user || !isPasswordValid) {
        return res.status(401).json(INVALID_CREDENTIALS)
    }

    const token = generateToken(user.id, res)

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                email: user.email,
                isAdmin: user.isAdmin,
            },
            token,
        },
    })
}

const logout = async (req: Request, res: Response) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) })

    res.status(200).json({
        status: 'success',
        message: 'Logged out',
    })
}

const forgotPassword = async (req: Request, res: Response) => {
    const body = res.locals.body as ForgotPasswordInput

    const { email } = body

    const user = await prisma.user.findUnique({
        where: {
            email: email,
        },
    })

    if (user) {
        const token = crypto.randomBytes(32).toString('hex')

        await prisma.$transaction([
            prisma.passwordResetToken.deleteMany({
                where: { userId: user.id },
            }),
            prisma.passwordResetToken.create({
                data: {
                    userId: user.id,
                    tokenHash: hashToken(token),
                    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
                },
            }),
        ])

        const link = `${process.env.FRONTEND_URL}/reset-password?token=${token}`

        sendMail(
            user.email,
            'Password reset',
            `<p>To reset your password, follow <a href="${link}">this link</a>. It expires in 30 minutes.</p>`,
        ).catch((err) => console.error('Failed to send reset email:', err))
    }

    res.status(200).json({ status: 'success' })
}

const resetPassword = async (req: Request, res: Response) => {
    const body = res.locals.body as ResetPasswordInput

    const { token, newPassword } = body

    const resetToken = await prisma.passwordResetToken.findUnique({
        where: { tokenHash: hashToken(token) },
    })

    if (!resetToken || resetToken.expiresAt < new Date()) {
        return res
            .status(400)
            .json({ error: 'Reset link is invalid or expired' })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await prisma.$transaction([
        prisma.user.update({
            where: { id: resetToken.userId },
            data: { password: hashedPassword, passwordChangedAt: new Date() },
        }),
        prisma.passwordResetToken.deleteMany({
            where: { userId: resetToken.userId },
        }),
    ])

    res.status(200).json({ status: 'success' })
}

const me = async (req: Request, res: Response) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            isAdmin: true,
            imgSrc: true,
            createdAt: true,
            password: true,
        },
    })

    if (!user) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    const { password, ...userData } = user

    res.status(200).json({
        status: 'success',
        data: { user: { ...userData, hasPassword: password !== null } },
    })
}

const updateUser = async (req: Request, res: Response) => {
    const body = res.locals.body as UpdateUserInput

    const { firstName, lastName, email, password } = body

    const userId = req.user!.id

    let updatedPassword = password

    if (password !== undefined) {
        const salt = await bcrypt.genSalt(10)
        updatedPassword = await bcrypt.hash(password, salt)
    }

    const updatedUser = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: updatedPassword,
            passwordChangedAt: new Date(),
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: updatedUser.id,
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                email: updatedUser.email,
                isAdmin: updatedUser.isAdmin,
            },
        },
    })
}

const updatePassword = async (req: Request, res: Response) => {
    const body = res.locals.body as UpdatePasswordSchema
    const userId = req.user!.id

    const { currentPassword, newPassword } = body

    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
    })

    if (!user) {
        return res.status(401).json({
            error: 'Not authenticated',
        })
    }

    // Accounts without a password (e.g. Google sign-in) can set one directly
    if (user.password) {
        if (!currentPassword) {
            return res.status(400).json({
                error: 'Validation failed',
                issues: [{ path: 'currentPassword', message: 'Required' }],
            })
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password)

        if (!isMatch) {
            return res.status(400).json({
                error: 'Validation failed',
                issues: [
                    {
                        path: 'currentPassword',
                        message: 'Current password is incorrect',
                    },
                ],
            })
        }
    }

    const salt = await bcrypt.genSalt(10)
    const password = await bcrypt.hash(newPassword, salt)

    const updatedUser = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            password,
        },
    })

    generateToken(userId, res)

    return res.status(200).json({
        status: 'success',
        data: {
            user: {
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                email: updatedUser.email,
            },
        },
    })
}

const updateProfileImage = async (req: Request, res: Response) => {
    const { imgSrc } = res.locals.body as UpdateProfileImageSchema
    const userId = req.user!.id

    const tmpPath = await resolveTmpFile(userId, imgSrc)

    if (!tmpPath) {
        return res.status(400).json({
            error: 'Image not found',
            issues: [
                { path: 'imgSrc', message: 'Upload the photo again, please' },
            ],
        })
    }

    const user = await prisma.user.findUnique({ where: { id: userId } })

    if (!user) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    const newImgSrc = await moveToUsers(tmpPath)

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { imgSrc: newImgSrc },
    })

    if (user.imgSrc) {
        await removeFile(path.join(USERS_DIR, path.basename(user.imgSrc)))
    }

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: userId,
                imgSrc: updatedUser.imgSrc,
            },
        },
    })
}

const deleteUser = async (req: Request, res: Response) => {
    const userId = req.user!.id

    const deletedUser = await prisma.user.delete({
        where: { id: userId },
    })

    if (deletedUser.imgSrc) {
        await removeFile(
            path.join(USERS_DIR, path.basename(deletedUser.imgSrc)),
        )
    }

    res.cookie('token', '', { httpOnly: true, expires: new Date(0) })

    res.status(200).json({
        status: 'success',
        data: {
            user: {
                id: deletedUser.id,
                firstName: deletedUser.firstName,
                lastName: deletedUser.lastName,
                email: deletedUser.email,
                isAdmin: deletedUser.isAdmin,
            },
        },
    })
}

export {
    googleLogin,
    signup,
    login,
    logout,
    forgotPassword,
    resetPassword,
    me,
    updateUser,
    updatePassword,
    updateProfileImage,
    deleteUser,
}
