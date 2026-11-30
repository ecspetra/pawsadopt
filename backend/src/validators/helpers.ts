import { z } from 'zod'
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '../constants.ts'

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

export const nonEmpty = z.string().min(1, 'Required')

export const required = z.string().trim().min(1, 'Required')

export const searchText = z
    .string()
    .trim()
    .transform((value) => value || undefined)
    .optional()

export const price = z
    .number({ error: 'Enter a price' })
    .int('Must be a whole number')
    .min(0, 'Cannot be negative')

export const normalizeEmail = (value: string) => value.trim().toLowerCase()

export const email = z
    .string()
    .overwrite(normalizeEmail)
    .min(1, 'Required')
    .pipe(z.email('Enter a valid email'))

export const password = z
    .string()
    .min(8, 'Password must be at least 8 characters')

export const phone = z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number')

export const date = z.iso.date('Enter a valid date')
