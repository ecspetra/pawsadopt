import { z } from 'zod'
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '../constants.ts'

export * from '../../../shared/validation.ts'

export const listParam = <T extends z.ZodType>(item: T) =>
    z.preprocess(
        (value) =>
            value === undefined
                ? undefined
                : Array.isArray(value)
                  ? value
                  : [value],
        z.array(item).optional(),
    )

export const paginationShape = (defaultLimit = DEFAULT_PAGE_SIZE) => ({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce
        .number()
        .int()
        .min(1)
        .max(MAX_PAGE_SIZE)
        .default(defaultLimit),
})
