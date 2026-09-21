export class ApiError extends Error {
    status: number

    constructor(message: string, status: number) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

const parseResponse = async <T>(res: Response): Promise<T> => {
    const data = await res.json()

    if (!res.ok) {
        throw new ApiError(data.error || 'Request failed', res.status)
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
