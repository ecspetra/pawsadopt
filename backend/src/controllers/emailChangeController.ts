import { prisma } from '../config/db.ts'
import {
    getAuthUser,
    notAuthenticatedError,
} from '../middleware/authMiddleware.ts'
import type { BodyHandler } from '../types/http.ts'
import { emailTakenError } from '../utils/accountErrors.ts'
import { HttpError, validationError } from '../utils/httpError.ts'
import { escapeHtml, sendMail } from '../utils/mailer.ts'
import {
    buildTokenLink,
    createOneTimeToken,
    hashOneTimeToken,
} from '../utils/oneTimeTokens.ts'
import { assertCurrentPassword } from '../utils/password.ts'
import { PrismaErrorCode, rethrowPrismaError } from '../utils/prismaErrors.ts'
import { sendSuccess } from '../utils/response.ts'
import type {
    ConfirmEmailChangeInput,
    RequestEmailChangeInput,
} from '../validators/auth.ts'

const EMAIL_CHANGE_TTL_HOURS = 24
const EMAIL_CHANGE_TTL_MS = EMAIL_CHANGE_TTL_HOURS * 60 * 60 * 1000

const invalidConfirmationLinkError = () =>
    new HttpError(400, 'Confirmation link is invalid or expired')

const sendConfirmationEmail = async (newEmail: string, token: string) => {
    const link = buildTokenLink('/confirm-email', token)

    await sendMail(
        newEmail,
        'Confirm your new email address',
        `<p>To use ${escapeHtml(newEmail)} for your Cat Shelter account, follow <a href="${link}">this link</a>. It expires in ${EMAIL_CHANGE_TTL_HOURS} hours.</p><p>If you didn't ask for this, you can ignore this email.</p>`,
    )
}

const sendEmailChangedNotice = (oldEmail: string, newEmail: string) =>
    sendMail(
        oldEmail,
        'Your email address was changed',
        `<p>The email address of your Cat Shelter account was changed to ${escapeHtml(newEmail)}.</p><p>If you didn't make this change, reset your password and contact us.</p>`,
    )

export const requestEmailChange: BodyHandler<RequestEmailChangeInput> = async (
    req,
    res,
) => {
    const userId = getAuthUser(req).id
    const { email: newEmail, currentPassword } = res.locals.body

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true, password: true },
    })

    if (!user) throw notAuthenticatedError()

    await assertCurrentPassword(user.password, currentPassword)

    if (newEmail === user.email) {
        throw validationError([
            { path: 'email', message: 'This is already your email' },
        ])
    }

    const owner = await prisma.user.findUnique({
        where: { email: newEmail },
        select: { id: true },
    })

    if (owner) throw emailTakenError()

    const { token, tokenHash } = createOneTimeToken()

    await prisma.$transaction([
        prisma.emailChangeToken.deleteMany({ where: { userId } }),
        prisma.emailChangeToken.create({
            data: {
                userId,
                newEmail,
                tokenHash,
                expiresAt: new Date(Date.now() + EMAIL_CHANGE_TTL_MS),
            },
        }),
    ])

    try {
        await sendConfirmationEmail(newEmail, token)
    } catch (error) {
        console.error('Failed to send email change confirmation:', error)
        await prisma.emailChangeToken.deleteMany({ where: { tokenHash } })
        throw new HttpError(
            503,
            'Could not send the confirmation email, please try again later',
        )
    }

    sendSuccess(res, { pendingEmail: newEmail })
}

export const confirmEmailChange: BodyHandler<ConfirmEmailChangeInput> = async (
    _req,
    res,
) => {
    const changeToken = await prisma.emailChangeToken.findUnique({
        where: { tokenHash: hashOneTimeToken(res.locals.body.token) },
        select: {
            id: true,
            userId: true,
            newEmail: true,
            expiresAt: true,
            user: { select: { email: true } },
        },
    })

    if (!changeToken || changeToken.expiresAt < new Date()) {
        throw invalidConfirmationLinkError()
    }

    const { id, userId, newEmail, user } = changeToken

    await prisma
        .$transaction(async (tx) => {
            const { count } = await tx.emailChangeToken.deleteMany({
                where: { id },
            })
            if (count === 0) throw invalidConfirmationLinkError()

            await tx.emailChangeToken.deleteMany({ where: { userId } })

            await tx.user.update({
                where: { id: userId },
                data: { email: newEmail },
            })
        })
        .catch(
            rethrowPrismaError({
                [PrismaErrorCode.UniqueConstraintFailed]: () =>
                    new HttpError(
                        409,
                        'This email is already registered to another account',
                    ),
            }),
        )

    sendEmailChangedNotice(user.email, newEmail).catch((error: unknown) =>
        console.error('Failed to send email change notice:', error),
    )

    sendSuccess(res, { email: newEmail })
}
