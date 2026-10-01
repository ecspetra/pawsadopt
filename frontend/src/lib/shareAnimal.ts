import type { Animal } from './types.ts'

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

// Native share sheet where available, otherwise copy the link
export const shareAnimal = async (animal: Animal): Promise<ShareResult> => {
    // Built from the id so query params or a hash never end up in the link
    const url = `${window.location.origin}/animals/${animal.id}`
    // No `text`: the share sheet's "Copy" would glue it onto the link
    const data = { title: `${animal.name} is looking for a home`, url }

    if (navigator.share && navigator.canShare?.(data) !== false) {
        try {
            await navigator.share(data)
            return 'shared'
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                return 'cancelled'
            }
        }
    }

    try {
        await navigator.clipboard.writeText(url)
        return 'copied'
    } catch {
        return 'failed'
    }
}
