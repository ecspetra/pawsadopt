import { faShareFromSquare } from '@fortawesome/free-regular-svg-icons'
import { FEEDBACK_MESSAGE_DURATION } from '../../lib/constants.ts'
import { SHARE_MESSAGES, shareAnimal } from '../../lib/shareAnimal.ts'
import type { Animal } from '../../lib/types.ts'
import { useTemporaryValue } from '../../hooks/useTemporaryValue.ts'
import Button from '../../components/ui/Button.tsx'

const ShareButton = ({ animal }: { animal: Pick<Animal, 'id' | 'name'> }) => {
    const [message, showMessage] = useTemporaryValue<string>(
        FEEDBACK_MESSAGE_DURATION,
    )

    const handleShare = async () => {
        const text = SHARE_MESSAGES[await shareAnimal(animal)]
        if (text) showMessage(text)
    }

    return (
        <span className="relative">
            <Button
                onClick={handleShare}
                variant="secondaryIcon"
                aria-label={`Share ${animal.name}`}
                icon={faShareFromSquare}
            />
            {/* Kept in the DOM so screen readers announce the message when it appears */}
            <span
                role="status"
                className={
                    message
                        ? 'absolute right-0 top-full mt-2 whitespace-nowrap rounded-lg bg-text-primary px-3 py-1 text-xs text-white'
                        : 'sr-only'
                }
            >
                {message}
            </span>
        </span>
    )
}

export default ShareButton
