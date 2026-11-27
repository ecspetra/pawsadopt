export interface ApiIssue {
    path: string
    message: string
}

export class ApiError extends Error {
    readonly status: number
    readonly issues: ApiIssue[]

    constructor(message: string, status: number, issues: ApiIssue[] = []) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.issues = issues
    }
}

/** Successful backend responses are wrapped as `{ status: 'success', data }` */
export interface ApiResponse<T> {
    status: 'success'
    data: T
}

/** Status used for requests that never reached the server */
const NETWORK_ERROR_STATUS = 0

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null

const isApiIssue = (value: unknown): value is ApiIssue =>
    isRecord(value) &&
    typeof value.path === 'string' &&
    typeof value.message === 'string'

const toApiError = (body: unknown, status: number) => {
    if (!isRecord(body)) return new ApiError('Request failed', status)

    const message =
        typeof body.error === 'string' && body.error
            ? body.error
            : 'Request failed'
    const issues = Array.isArray(body.issues)
        ? body.issues.filter(isApiIssue)
        : []

    return new ApiError(message, status, issues)
}

const request = async <T>(path: string, init: RequestInit): Promise<T> => {
    let res: Response

    try {
        res = await fetch(`/api${path}`, init)
    } catch (error) {
        // Let TanStack Query see aborts for what they are
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw error
        }
        throw new ApiError(
            'Could not reach the server. Check your connection and try again.',
            NETWORK_ERROR_STATUS,
        )
    }

    const body: unknown =
        res.status === 204 ? undefined : await res.json().catch(() => undefined)

    if (!res.ok) throw toApiError(body, res.status)

    // Trust boundary: response bodies are not validated at runtime
    return body as T
}

const jsonRequest = (method: 'POST' | 'PATCH', body: unknown): RequestInit => ({
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
})

export const apiGet = <T>(path: string, signal?: AbortSignal) =>
    request<T>(path, { signal })

export const apiPost = <T = unknown>(path: string, body: unknown) =>
    request<T>(path, jsonRequest('POST', body))

export const apiPatch = <T = unknown>(path: string, body: unknown) =>
    request<T>(path, jsonRequest('PATCH', body))

export const apiDelete = <T = unknown>(path: string) =>
    request<T>(path, { method: 'DELETE' })

export const apiPostForm = <T = unknown>(path: string, formData: FormData) =>
    request<T>(path, { method: 'POST', body: formData })

export const isApiErrorWithStatus = (error: unknown, status: number) =>
    error instanceof ApiError && error.status === status

export const isNotFoundError = (error: unknown) =>
    isApiErrorWithStatus(error, 404)

/** 4xx errors won't succeed on retry */
export const isClientError = (error: unknown) =>
    error instanceof ApiError && error.status >= 400 && error.status < 500

type SearchParamValue =
    string | number | boolean | readonly string[] | null | undefined

/** Builds a query string: arrays become repeated keys and empty values are skipped */
export const toSearchParams = (params: Record<string, SearchParamValue>) => {
    const search = new URLSearchParams()

    for (const [key, value] of Object.entries(params)) {
        if (Array.isArray(value)) {
            value.forEach((item) => search.append(key, item))
        } else if (value) {
            search.set(key, String(value))
        }
    }

    return search
}
