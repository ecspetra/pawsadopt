import { z } from 'zod'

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

export const paginationShape = {
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
}
