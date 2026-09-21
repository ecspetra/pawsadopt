import type { RequestHandler } from 'express'

type FieldKind = 'number' | 'boolean' | 'json'

const parsers: Record<FieldKind, (value: unknown) => unknown> = {
    number: (value) =>
        typeof value === 'string' && value.trim() !== ''
            ? Number(value)
            : value,
    boolean: (value) =>
        value === 'true' ? true : value === 'false' ? false : value,
    json: (value) => {
        if (typeof value !== 'string') return value
        try {
            return JSON.parse(value)
        } catch {
            return value
        }
    },
}

export const parseMultipartFields =
    (fields: Record<string, FieldKind>): RequestHandler =>
    (req, res, next) => {
        const body = { ...req.body }

        for (const [name, kind] of Object.entries(fields)) {
            if (name in body) body[name] = parsers[kind](body[name])
        }

        req.body = body
        next()
    }
