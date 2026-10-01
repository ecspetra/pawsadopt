import { useEffect, useState } from 'react'
import { faShareFromSquare } from '@fortawesome/free-regular-svg-icons'
import { type ShareResult, shareAnimal } from '../../lib/shareAnimal.ts'
import type { Animal } from '../../lib/types.ts'
import Button from '../../components/ui/Button.tsx'

const SHARE_MESSAGES: Partial<Record<ShareResult, string>> = {
    copied: 'Link copied',
    failed: "Couldn't copy the link",
}

const MESSAGE_DURATION = 2000

// Share button with a short-lived "Link copied" tooltip for the clipboard fallback
const ShareButton = ({ animal }: { animal: Animal }) => {
    const [message, setMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!message) return
        const timeout = setTimeout(() => setMessage(null), MESSAGE_DURATION)
        return () => clearTimeout(timeout)
    }, [message])

    const handleShare = async () => {
        const result = await shareAnimal(animal)
        setMessage(SHARE_MESSAGES[result] ?? null)
    }

    return (
        <span className="relative">
            <Button
                onClick={handleShare}
                variant="secondaryIcon"
                aria-label={`Share ${animal.name}`}
                icon={faShareFromSquare}
            />
            {message && (
                <span
                    role="status"
                    className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-lg bg-text-primary px-3 py-1 text-xs text-white"
                >
                    {message}
                </span>
            )}
        </span>
    )
}

export default ShareButton
