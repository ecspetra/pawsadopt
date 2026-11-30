import type { Request, RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import {
    type AuthTokenPayload,
    readAuthToken,
    verifyAuthToken,
} from '../utils/authToken.ts'
import { HttpError } from '../utils/httpError.ts'
import { isAuthTokenRevoked } from '../utils/sessions.ts'

export type AuthUser = NonNullable<Request['user']>

const NOT_AUTHENTICATED = 'Not authenticated'

export const notAuthenticatedError = () => new HttpError(401, NOT_AUTHENTICATED)

const isIssuedBefore = (payload: AuthTokenPayload, date: Date | null) =>
    date !== null && payload.iat < Math.floor(date.getTime() / 1000)

export const requireAuth: RequestHandler = async (req, _res, next) => {
    const token = readAuthToken(req)
    if (!token) throw notAuthenticatedError()

    const payload = verifyAuthToken(token)
    if (!payload) throw new HttpError(401, 'Invalid or expired token')

    const [user, isRevoked] = await Promise.all([
        prisma.user.findUnique({
            where: { id: payload.id },
            select: { id: true, isAdmin: true, passwordChangedAt: true },
        }),
        isAuthTokenRevoked(payload.jti),
    ])
    if (!user || isRevoked) throw notAuthenticatedError()

    if (isIssuedBefore(payload, user.passwordChangedAt)) {
        throw new HttpError(401, 'Session expired, please log in again')
    }

    req.user = { id: user.id, isAdmin: user.isAdmin }
    next()
}

export const requireAdmin: RequestHandler = (req, _res, next) => {
    if (!getAuthUser(req).isAdmin) {
        throw new HttpError(403, 'Admin access required')
    }
    next()
}

export const getAuthUser = (req: Request): AuthUser => {
    if (!req.user) {
        throw new Error('getAuthUser() used on a route without requireAuth')
    }
    return req.user
}
