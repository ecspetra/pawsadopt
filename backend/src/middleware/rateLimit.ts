import { rateLimit } from 'express-rate-limit'

// Each request sends an email, so cap how often one client can trigger it
export const passwordResetLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later' },
})
