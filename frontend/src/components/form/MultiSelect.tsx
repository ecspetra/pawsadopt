import { useEffect, useId, useRef, useState } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { inputClassName } from './inputStyles.ts'

interface MultiSelectProps {
    label: string
    options: readonly string[]
    selected: readonly string[] | undefined
    inputProps: UseFormRegisterReturn
    placeholder?: string
}

const getSummary = (selected: readonly string[], placeholder: string) => {
    if (selected.length === 0) return placeholder
    if (selected.length <= 2) return selected.join(', ')
    return `${selected.length} selected`
}

const MultiSelect = ({
    label,
    options,
    selected = [],
    inputProps,
    placeholder = 'Any',
}: MultiSelectProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)
    const panelId = useId()

    useEffect(() => {
        if (!isOpen) return

        const handlePointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false)
        }
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false)
        }

        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    return (
        <div ref={rootRef} className="relative flex flex-col gap-1 text-sm">
            <span className="text-neutral-500">{label}</span>
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                className={`${inputClassName} flex min-w-44 cursor-pointer items-center justify-between gap-3 text-left`}
            >
                <span className="truncate">
                    {getSummary(selected, placeholder)}
                </span>
                <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`text-xs duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <fieldset
                id={panelId}
                className={`absolute left-0 top-full z-10 mt-1 max-h-64 min-w-full overflow-y-auto rounded-xl border border-neutral-300 bg-white p-2 shadow-lg ${isOpen ? '' : 'hidden'}`}
            >
                <legend className="sr-only">{label}</legend>
                {options.map((option) => (
                    <label
                        key={option}
                        className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-2 py-2 hover:bg-neutral-100"
                    >
                        <input type="checkbox" value={option} {...inputProps} />
                        {option}
                    </label>
                ))}
            </fieldset>
        </div>
    )
}

export default MultiSelect
