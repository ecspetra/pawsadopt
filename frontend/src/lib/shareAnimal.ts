import type { Animal } from './types.ts'

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

export const shareAnimal = async ({
    id,
    name,
}: Pick<Animal, 'id' | 'name'>): Promise<ShareResult> => {
    const url = `${window.location.origin}/animals/${id}`
    const data = { title: `${name} is looking for a home`, url }

    if (navigator.share && navigator.canShare?.(data) !== false) {
        try {
            await navigator.share(data)
            return 'shared'
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                return 'cancelled'
            }
            // Any other failure falls back to copying the link
        }
    }

    try {
        await navigator.clipboard.writeText(url)
        return 'copied'
    } catch {
        return 'failed'
    }
}

export const SHARE_MESSAGES: Partial<Record<ShareResult, string>> = {
    copied: 'Link copied',
    failed: "Couldn't copy the link",
}
