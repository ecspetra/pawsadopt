import type { Request, RequestHandler } from 'express'
import type { z, ZodType } from 'zod'
import { validationError } from '../utils/httpError.ts'
import { removeFile } from '../utils/uploads.ts'

type Source = 'body' | 'query'

type ValidatedHandler<TSource extends Source, TData> = RequestHandler<
    Request['params'],
    unknown,
    unknown,
    Request['query'],
    Record<TSource, TData>
>

/**
 * Parses `req[source]` with `schema` and stores the result in
 * `res.locals[source]`, or responds 400 with the validation issues.
 */
const validate =
    <TSource extends Source, TSchema extends ZodType>(
        source: TSource,
        schema: TSchema,
    ): ValidatedHandler<TSource, z.output<TSchema>> =>
    async (req, res, next) => {
        const result = schema.safeParse(req[source])

        if (!result.success) {
            if (req.file) await removeFile(req.file.path)

            throw validationError(
                result.error.issues.map((issue) => ({
                    path: issue.path.map(String).join('.'),
                    message: issue.message,
                })),
            )
        }

        Object.assign(res.locals, { [source]: result.data })
        next()
    }

export const validateBody = <TSchema extends ZodType>(schema: TSchema) =>
    validate('body', schema)

export const validateQuery = <TSchema extends ZodType>(schema: TSchema) =>
    validate('query', schema)
