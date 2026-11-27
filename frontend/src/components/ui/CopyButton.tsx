import { faCopy } from '@fortawesome/free-regular-svg-icons'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { FEEDBACK_MESSAGE_DURATION } from '../../lib/constants.ts'
import { useTemporaryValue } from '../../hooks/useTemporaryValue.ts'
import Button from './Button.tsx'

interface CopyButtonProps {
    value: string
    label: string
}

const CopyButton = ({ value, label }: CopyButtonProps) => {
    const [isCopied, showCopied] = useTemporaryValue<true>(
        FEEDBACK_MESSAGE_DURATION,
    )
    const currentLabel = isCopied ? 'Copied' : label

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value)
            showCopied(true)
        } catch {
            // Clipboard access denied: nothing to confirm
        }
    }

    return (
        <Button
            variant="icon"
            size="small"
            onClick={handleCopy}
            aria-label={currentLabel}
            title={currentLabel}
            icon={isCopied ? faCheck : faCopy}
        />
    )
}

export default CopyButton
