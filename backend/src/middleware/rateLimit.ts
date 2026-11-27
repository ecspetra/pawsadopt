import { type Options, rateLimit } from 'express-rate-limit'
import { getAuthUser } from './authMiddleware.ts'

const WINDOW_MS = 15 * 60 * 1000

const sharedOptions = {
    windowMs: WINDOW_MS,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later' },
} satisfies Partial<Options>

/** Limits password reset emails per IP. */
export const passwordResetLimiter = rateLimit({ ...sharedOptions, limit: 5 })

/** Slows down credential guessing: only failed attempts count, per IP. */
export const authLimiter = rateLimit({
    ...sharedOptions,
    limit: 10,
    skipSuccessfulRequests: true,
})

/**
 * Slows down guessing the current password with a stolen session: failed
 * attempts count per user, not per IP. Must run after `requireAuth`.
 */
export const reauthLimiter = rateLimit({
    ...sharedOptions,
    limit: 10,
    skipSuccessfulRequests: true,
    keyGenerator: (req) => getAuthUser(req).id,
})

/** Caps uploads per user, since each one sits on disk until cleanup. Must run after `requireAuth`. */
export const uploadLimiter = rateLimit({
    ...sharedOptions,
    limit: 30,
    keyGenerator: (req) => getAuthUser(req).id,
})
