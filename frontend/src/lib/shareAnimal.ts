import type { Animal } from './types.ts'

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

export const shareAnimal = async (animal: Animal): Promise<ShareResult> => {
    const url = `${window.location.origin}/animals/${animal.id}`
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

export const SHARE_MESSAGES: Partial<Record<ShareResult, string>> = {
    copied: 'Link copied',
    failed: "Couldn't copy the link",
}

export const SHARE_MESSAGE_DURATION = 2000
