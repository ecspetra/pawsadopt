import fs from 'node:fs'
import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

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

export const validateBody =
    (schema: ZodType): RequestHandler =>
    (req, res, next) => {
        const result = schema.safeParse(req.body)

        if (!result.success) {
            if (req.file) fs.unlink(req.file.path, () => {})

            return res.status(400).json({
                error: 'Validation failed',
                issues: result.error.issues.map((issue) => ({
                    path: issue.path.join('.'),
                    message: issue.message,
                })),
            })
        }

        res.locals.body = result.data
        next()
    }
