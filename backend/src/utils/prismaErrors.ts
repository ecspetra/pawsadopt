import { Prisma } from '../generated/prisma/client.ts'
import { HttpError } from './httpError.ts'

export const PrismaErrorCode = {
    UniqueConstraintFailed: 'P2002',
    ForeignKeyConstraintFailed: 'P2003',
    RecordNotFound: 'P2025',
} as const

export type PrismaErrorCode =
    (typeof PrismaErrorCode)[keyof typeof PrismaErrorCode]

export const isPrismaError = (
    error: unknown,
    code: PrismaErrorCode,
): error is Prisma.PrismaClientKnownRequestError =>
    error instanceof Prisma.PrismaClientKnownRequestError && error.code === code

/**
 * For `.catch()` on an update/delete: turns "record not found" into a 404
 * with the given message and rethrows anything else.
 */
export const rethrowNotFound =
    (message: string) =>
    (error: unknown): never => {
        throw isPrismaError(error, PrismaErrorCode.RecordNotFound)
            ? new HttpError(404, message)
            : error
    }
