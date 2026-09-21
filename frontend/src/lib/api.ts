export const apiGet = async <T>(
    path: string,
    signal?: AbortSignal,
): Promise<T> => {
    const res = await fetch(`/api${path}`, { signal })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

export const apiPost = async <T>(path: string, body: unknown): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

export const apiPostForm = async <T>(
    path: string,
    formData: FormData,
): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'POST',
        body: formData,
    })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

export const apiPatch = async <T>(path: string, body: unknown): Promise<T> => {
    const res = await fetch(`/api${path}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

export const apiDelete = async <T>(path: string): Promise<T> => {
    const res = await fetch(`/api${path}`, { method: 'DELETE' })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}
