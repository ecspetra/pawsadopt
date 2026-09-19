import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

// Express 5 makes req.query read-only, so the parsed result goes to res.locals.query
export const validateQuery =
    (schema: ZodType): RequestHandler =>
    (req, res, next) => {
        const result = schema.safeParse(req.query)

        if (!result.success) {
            return res.status(400).json({
                error: 'Validation failed',
                issues: result.error.issues.map((issue) => ({
                    path: issue.path.join('.'),
                    message: issue.message,
                })),
            })
        }

        res.locals.query = result.data
        next()
    }
