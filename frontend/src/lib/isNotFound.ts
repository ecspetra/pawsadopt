import { ApiError } from './api.ts'

export const isNotFoundError = (error: unknown) =>
    error instanceof ApiError && error.status === 404
