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

export const required = z.string().trim().min(1, 'Required')

export const email = required.pipe(z.email('Enter a valid email'))

export const password = z
    .string()
    .min(8, 'Password must be at least 8 characters')

export const phone = z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number')

export const date = z.iso.date('Enter a valid date')
