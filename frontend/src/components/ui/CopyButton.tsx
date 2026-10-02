import { useEffect, useState } from 'react'
import { faCopy } from '@fortawesome/free-regular-svg-icons'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { COPY_FEEDBACK_DURATION } from '../../lib/constants.ts'
import Button from './Button.tsx'

interface CopyButtonProps {
    value: string
    label: string
}

const CopyButton = ({ value, label }: CopyButtonProps) => {
    const [isCopied, setIsCopied] = useState(false)

    useEffect(() => {
        if (!isCopied) return
        const timeout = setTimeout(
            () => setIsCopied(false),
            COPY_FEEDBACK_DURATION,
        )
        return () => clearTimeout(timeout)
    }, [isCopied])

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value)
            setIsCopied(true)
        } catch {
            setIsCopied(false)
        }
    }

    return (
        <Button
            variant="icon"
            size="small"
            onClick={handleCopy}
            aria-label={isCopied ? 'Copied' : label}
            title={isCopied ? 'Copied' : label}
            icon={isCopied ? faCheck : faCopy}
        />
    )
}

export default CopyButton
