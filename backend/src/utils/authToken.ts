import { randomUUID } from 'node:crypto'
import type { CookieOptions, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { env } from '../config/env.ts'

export const AUTH_COOKIE_NAME = 'token'

const JWT_ALGORITHM = 'HS256'

const authCookieOptions: CookieOptions = {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
}

/** Every session token has an id (`jti`) so it can be revoked on its own. */
const authTokenPayloadSchema = z.object({
    id: z.string().min(1),
    jti: z.string().min(1),
    iat: z.number(),
    exp: z.number(),
})

export type AuthTokenPayload = z.infer<typeof authTokenPayloadSchema>

/** Signs a new session token for the user and stores it in the httpOnly auth cookie. */
export const issueAuthToken = (res: Response, userId: string): void => {
    const token = jwt.sign({ id: userId }, env.jwtSecret, {
        algorithm: JWT_ALGORITHM,
        expiresIn: env.jwtExpiresInSeconds,
        jwtid: randomUUID(),
    })

    res.cookie(AUTH_COOKIE_NAME, token, {
        ...authCookieOptions,
        maxAge: env.jwtExpiresInSeconds * 1000,
    })
}

export const clearAuthCookie = (res: Response): void => {
    res.clearCookie(AUTH_COOKIE_NAME, authCookieOptions)
}

/** Reads the token from a `Bearer` Authorization header, falling back to the auth cookie. */
export const readAuthToken = (req: Request): string | undefined => {
    const [scheme, credentials] = req.headers.authorization?.split(' ') ?? []

    if (scheme === 'Bearer') return credentials

    const cookieToken: unknown = req.cookies?.[AUTH_COOKIE_NAME]
    return typeof cookieToken === 'string' ? cookieToken : undefined
}

/** Returns the token payload, or null when the token is invalid, expired or malformed. */
export const verifyAuthToken = (token: string): AuthTokenPayload | null => {
    try {
        const decoded = jwt.verify(token, env.jwtSecret, {
            algorithms: [JWT_ALGORITHM],
        })
        const result = authTokenPayloadSchema.safeParse(decoded)
        return result.success ? result.data : null
    } catch {
        return null
    }
}
