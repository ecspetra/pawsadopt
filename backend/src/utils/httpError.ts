export interface ApiIssue {
    path: string
    message: string
}

/**
 * An error with a status code and a message that are safe to send to the client.
 * Throw it from any handler; the central error handler turns it into
 * `{ error: message, issues? }`.
 */
export class HttpError extends Error {
    readonly status: number
    readonly issues: ApiIssue[] | undefined

    constructor(status: number, message: string, issues?: ApiIssue[]) {
        super(message)
        this.name = 'HttpError'
        this.status = status
        this.issues = issues
    }
}

export const VALIDATION_FAILED_MESSAGE = 'Validation failed'

export const validationError = (issues: ApiIssue[]) =>
    new HttpError(400, VALIDATION_FAILED_MESSAGE, issues)
