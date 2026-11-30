import { type Options, rateLimit } from 'express-rate-limit'
import { getAuthUser } from './authMiddleware.ts'

const WINDOW_MS = 15 * 60 * 1000

const sharedOptions = {
    windowMs: WINDOW_MS,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later' },
} satisfies Partial<Options>

export const passwordResetLimiter = rateLimit({ ...sharedOptions, limit: 5 })

export const authLimiter = rateLimit({
    ...sharedOptions,
    limit: 10,
    skipSuccessfulRequests: true,
})

export const reauthLimiter = rateLimit({
    ...sharedOptions,
    limit: 10,
    skipSuccessfulRequests: true,
    keyGenerator: (req) => getAuthUser(req).id,
})

export const uploadLimiter = rateLimit({
    ...sharedOptions,
    limit: 30,
    keyGenerator: (req) => getAuthUser(req).id,
})
