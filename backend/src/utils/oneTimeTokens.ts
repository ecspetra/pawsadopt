import { createHash, randomBytes } from 'node:crypto'
import { env } from '../config/env.ts'

const TOKEN_BYTES = 32

/** Only the hash is stored, so a database leak doesn't expose usable links. */
export const hashOneTimeToken = (token: string) =>
    createHash('sha256').update(token).digest('hex')

/** A random token for an emailed link (password reset, email change). */
export const createOneTimeToken = () => {
    const token = randomBytes(TOKEN_BYTES).toString('hex')
    return { token, tokenHash: hashOneTimeToken(token) }
}

/** Link to a frontend page that consumes the token, e.g. `/reset-password?token=...`. */
export const buildTokenLink = (pagePath: string, token: string) => {
    if (!env.frontendUrl) throw new Error('FRONTEND_URL is not configured')

    return `${env.frontendUrl.replace(/\/+$/, '')}${pagePath}?token=${token}`
}
