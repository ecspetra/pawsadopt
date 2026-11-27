import { prisma } from '../config/db.ts'
import type { AuthTokenPayload } from './authToken.ts'

/** Revokes a single session token (e.g. on logout) until it would expire anyway. Idempotent. */
export const revokeAuthToken = async ({
    jti,
    exp,
}: AuthTokenPayload): Promise<void> => {
    await prisma.revokedToken.createMany({
        data: [{ jti, expiresAt: new Date(exp * 1000) }],
        skipDuplicates: true,
    })
}

export const isAuthTokenRevoked = async (jti: string): Promise<boolean> => {
    const revoked = await prisma.revokedToken.findUnique({
        where: { jti },
        select: { jti: true },
    })
    return revoked !== null
}

/** Deletes revoked session tokens and one-time tokens past their expiry; returns the row count. */
export const deleteExpiredAuthRecords = async (): Promise<number> => {
    const where = { expiresAt: { lt: new Date() } }

    const results = await prisma.$transaction([
        prisma.revokedToken.deleteMany({ where }),
        prisma.passwordResetToken.deleteMany({ where }),
        prisma.emailChangeToken.deleteMany({ where }),
    ])

    return results.reduce((total, { count }) => total + count, 0)
}
