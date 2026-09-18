export async function apiGet<T>(path: string): Promise<T> {
    const res = await fetch(`/api${path}`)

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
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

export async function apiPatch<T>(path: string, body: unknown): Promise<T> {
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

export async function apiDelete<T>(path: string): Promise<T> {
    const res = await fetch(`/api${path}`, { method: 'DELETE' })

    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.error || 'Request failed')
    }

    return data
}
