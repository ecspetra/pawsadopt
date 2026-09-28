// One entry per invalid field, as sent by validate.ts on the server
export interface ApiIssue {
    path: string
    message: string
}

export class ApiError extends Error {
    status: number
    issues: ApiIssue[]

    constructor(message: string, status: number, issues: ApiIssue[] = []) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.issues = issues
    }
}

const parseResponse = async <T>(res: Response): Promise<T> => {
    // 204 has no body, and a proxy error page isn't JSON — don't let res.json() throw on them
    const data =
        res.status === 204 ? undefined : await res.json().catch(() => undefined)

    if (!res.ok) {
        throw new ApiError(
            data?.error || 'Request failed',
            res.status,
            data?.issues ?? [],
        )
    }

    return data
}

export const apiGet = async <T>(
    path: string,
    signal?: AbortSignal,
): Promise<T> => {
    const res = await fetch(`/api${path}`, { signal })

    return parseResponse<T>(res)
}

export const apiPost = async <T>(path: string, body: unknown): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })

    return parseResponse<T>(res)
}

export const apiPostForm = async <T>(
    path: string,
    formData: FormData,
): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'POST',
        body: formData,
    })

    return parseResponse<T>(res)
}

export const apiPatch = async <T>(path: string, body: unknown): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })

    return parseResponse<T>(res)
}

export const apiDelete = async <T>(path: string): Promise<T> => {
    const res = await fetch(`/api${path}`, { method: 'DELETE' })

    return parseResponse<T>(res)
}
