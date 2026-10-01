import fs from 'node:fs'
import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

type Source = 'body' | 'query' | 'params'

export const validate =
    (source: Source, schema: ZodType): RequestHandler =>
    (req, res, next) => {
        const result = schema.safeParse(req[source])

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

        res.locals[source] = result.data
        next()
    }

export const validateBody = (schema: ZodType) => validate('body', schema)
export const validateQuery = (schema: ZodType) => validate('query', schema)
