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

type PrismaErrorMap = Partial<Record<PrismaErrorCode, () => Error>>

const isPrismaErrorCode = (code: string): code is PrismaErrorCode =>
    Object.values<string>(PrismaErrorCode).includes(code)

export const rethrowPrismaError =
    (errors: PrismaErrorMap) =>
    (error: unknown): never => {
        const toError =
            error instanceof Prisma.PrismaClientKnownRequestError &&
            isPrismaErrorCode(error.code)
                ? errors[error.code]
                : undefined

        throw toError ? toError() : error
    }

export const rethrowNotFound = (message: string) =>
    rethrowPrismaError({
        [PrismaErrorCode.RecordNotFound]: () => new HttpError(404, message),
    })
