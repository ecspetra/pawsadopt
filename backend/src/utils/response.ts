import type { Response } from 'express'

export interface ApiSuccess<T> {
    status: 'success'
    data?: T
}

/** Sends `{ status: 'success', data }`; `data` is omitted from the JSON when undefined. */
export const sendSuccess = <T>(
    res: Response,
    data?: T,
    statusCode = 200,
): void => {
    const body: ApiSuccess<T> = { status: 'success', data }
    res.status(statusCode).json(body)
}
