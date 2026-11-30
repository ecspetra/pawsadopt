import { createHash, randomBytes } from 'node:crypto'
import { env } from '../config/env.ts'

const TOKEN_BYTES = 32

export const hashOneTimeToken = (token: string) =>
    createHash('sha256').update(token).digest('hex')

export const createOneTimeToken = () => {
    const token = randomBytes(TOKEN_BYTES).toString('hex')
    return { token, tokenHash: hashOneTimeToken(token) }
}

export const buildTokenLink = (pagePath: string, token: string) => {
    if (!env.frontendUrl) throw new Error('FRONTEND_URL is not configured')

    return `${env.frontendUrl.replace(/\/+$/, '')}${pagePath}?token=${token}`
}
