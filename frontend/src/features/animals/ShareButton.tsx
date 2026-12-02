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
            <span
                role="status"
                className={
                    message
                        ? 'absolute top-full right-0 mt-2 rounded-lg bg-text-primary px-3 py-1 text-xs whitespace-nowrap text-white'
                        : 'sr-only'
                }
            >
                {message}
            </span>
        </span>
    )
}

export default ShareButton
