import { useEffect, useId, useRef, useState } from 'react'
import {
    type FieldValues,
    type Path,
    useFormContext,
    useWatch,
} from 'react-hook-form'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { inputClassName } from './inputStyles.ts'

interface MultiSelectProps<T extends FieldValues> {
    name: Path<T>
    label: string
    options: readonly string[]
    placeholder?: string
}

const getSelectionSummary = (selected: string[], placeholder: string) => {
    if (selected.length === 0) return placeholder
    if (selected.length <= 2) return selected.join(', ')
    return `${selected.length} selected`
}

/** Dropdown of checkboxes bound to an array field of the surrounding react-hook-form */
const MultiSelect = <T extends FieldValues>({
    name,
    label,
    options,
    placeholder = 'Any',
}: MultiSelectProps<T>) => {
    const { register, control } = useFormContext<T>()
    const value = useWatch({ control, name })
    const selected = Array.isArray(value)
        ? value.filter((item: unknown) => typeof item === 'string')
        : []
    const [isOpen, setIsOpen] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)
    const labelId = useId()
    const summaryId = useId()
    const panelId = useId()

    useEffect(() => {
        if (!isOpen) return

        const handlePointerDown = (event: PointerEvent) => {
            const root = rootRef.current
            if (event.target instanceof Node && root?.contains(event.target)) {
                return
            }
            setIsOpen(false)
        }

        // Escape closes only the dropdown: canceling the key event keeps the
        // dialog this is rendered in from closing (and discarding unapplied choices)
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return

            event.preventDefault()
            setIsOpen(false)
            // The panel is about to be hidden: don't leave focus on a hidden checkbox
            if (rootRef.current?.contains(document.activeElement)) {
                buttonRef.current?.focus()
            }
        }

        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    const registration = register(name)

    return (
        <div ref={rootRef} className="relative flex flex-col gap-1 text-sm">
            <span id={labelId} className="text-neutral-500">
                {label}
            </span>
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-labelledby={`${labelId} ${summaryId}`}
                onClick={() => setIsOpen((open) => !open)}
                className={`${inputClassName} flex min-w-44 cursor-pointer items-center justify-between gap-3 text-left`}
            >
                <span id={summaryId} className="truncate">
                    {getSelectionSummary(selected, placeholder)}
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
                        <input
                            type="checkbox"
                            value={option}
                            {...registration}
                        />
                        {option}
                    </label>
                ))}
            </fieldset>
        </div>
    )
}

export default MultiSelect
