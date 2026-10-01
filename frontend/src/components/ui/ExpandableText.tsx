import { useId, useLayoutEffect, useRef, useState } from 'react'

// Tailwind needs full class names in the source, so they can't be built as `line-clamp-${n}`
const clampClasses = {
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
    5: 'line-clamp-5',
} as const

interface ExpandableTextProps {
    children: string
    lines?: keyof typeof clampClasses
    className?: string
}

// Clamps text to a few lines and shows "Show more" only when it really overflows.
// Overflow depends on the card width, so it's measured, not guessed from the length.
const ExpandableText = ({
    children,
    lines = 3,
    className = '',
}: ExpandableTextProps) => {
    const textRef = useRef<HTMLParagraphElement>(null)
    const [isExpanded, setIsExpanded] = useState(false)
    const [isOverflowing, setIsOverflowing] = useState(false)
    const textId = useId()

    useLayoutEffect(() => {
        const text = textRef.current
        // While expanded nothing is clipped, so keep the last measurement
        if (!text || isExpanded) return

        const measure = () =>
            setIsOverflowing(text.scrollHeight > text.clientHeight + 1)

        measure()
        // Re-measure when the card gets narrower or wider
        const observer = new ResizeObserver(measure)
        observer.observe(text)
        return () => observer.disconnect()
    }, [children, isExpanded])

    return (
        <div className={className}>
            <p
                id={textId}
                ref={textRef}
                className={isExpanded ? undefined : clampClasses[lines]}
            >
                {children}
            </p>
            {(isOverflowing || isExpanded) && (
                <button
                    type="button"
                    onClick={() => setIsExpanded((expanded) => !expanded)}
                    aria-expanded={isExpanded}
                    aria-controls={textId}
                    className="mt-1 cursor-pointer font-medium underline-offset-2 hover:underline"
                >
                    {isExpanded ? 'Show less' : 'Show more'}
                </button>
            )}
        </div>
    )
}

export default ExpandableText
