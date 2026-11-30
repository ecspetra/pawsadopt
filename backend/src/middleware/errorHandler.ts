import type { ErrorRequestHandler, RequestHandler } from 'express'
import multer from 'multer'
import { env } from '../config/env.ts'
import { type ApiIssue, HttpError } from '../utils/httpError.ts'
import { isPrismaError, PrismaErrorCode } from '../utils/prismaErrors.ts'

interface ErrorBody {
    error: string
    issues?: ApiIssue[]
    message?: string
    stack?: string
}

interface ErrorResponse {
    status: number
    body: ErrorBody
}

const isExposedClientError = (
    error: unknown,
): error is Error & { status: number } =>
    error instanceof Error &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500 &&
    'expose' in error &&
    error.expose === true

const toErrorResponse = (error: unknown): ErrorResponse => {
    if (error instanceof HttpError) {
        return {
            status: error.status,
            body: {
                error: error.message,
                ...(error.issues && { issues: error.issues }),
            },
        }
    }

    if (error instanceof multer.MulterError) {
        return { status: 400, body: { error: error.message } }
    }

    if (isPrismaError(error, PrismaErrorCode.RecordNotFound)) {
        return { status: 404, body: { error: 'Not found' } }
    }

    if (isExposedClientError(error)) {
        return { status: error.status, body: { error: error.message } }
    }

    console.error(error)

    return {
        status: 500,
        body: {
            error: 'Internal server error',
            ...(env.isDevelopment &&
                error instanceof Error && {
                    message: error.message,
                    stack: error.stack,
                }),
        },
    }
}

export const notFoundHandler: RequestHandler = (_req, res) => {
    const body: ErrorBody = { error: 'Not found' }
    res.status(404).json(body)
}

export const errorHandler: ErrorRequestHandler = (
    error: unknown,
    _req,
    res,
    next,
) => {
    if (res.headersSent) {
        next(error)
        return
    }

    const { status, body } = toErrorResponse(error)
    res.status(status).json(body)
}
