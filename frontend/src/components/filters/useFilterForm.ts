import { type BaseSyntheticEvent, useState } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

/** Every filter form has a free-text search and a sort select next to the filters modal */
export interface SearchableFilters {
    name?: string
    sort?: string
}

export interface FilterFormControls<T> {
    isOpen: boolean
    open: () => void
    submit: (event?: BaseSyntheticEvent) => Promise<void>
    close: () => void
    clearAll: () => void
    remove: (without: T) => void
    clearSearch: () => void
}

interface UseFilterFormOptions<T> {
    defaultValues: T
    /** The currently applied filters */
    filters: T
    onChange: (filters: T) => void
}

/**
 * Behaviour shared by the filter bars: the modal edits a draft that is only
 * applied on submit, while search and sort apply immediately.
 */
export const useFilterForm = <T extends FieldValues & SearchableFilters>(
    { reset, getValues, handleSubmit }: UseFormReturn<T>,
    { defaultValues, filters, onChange }: UseFilterFormOptions<T>,
): FilterFormControls<T> => {
    const [isOpen, setIsOpen] = useState(false)

    const apply = (values: T) => {
        onChange(values)
        setIsOpen(false)
    }

    const resetAndApply = (values: T) => {
        reset(values)
        apply(values)
    }

    return {
        isOpen,
        open: () => setIsOpen(true),
        submit: handleSubmit(apply),
        /** Discards unapplied choices made in the modal, but keeps the typed search text */
        close: () => {
            reset({ ...defaultValues, ...filters, name: getValues().name })
            setIsOpen(false)
        },
        /** Clears the filters but keeps search and sort */
        clearAll: () => {
            const { name, sort } = getValues()
            resetAndApply({ ...defaultValues, name, sort })
        },
        remove: (without: T) =>
            resetAndApply({
                ...defaultValues,
                ...without,
                name: getValues().name,
            }),
        clearSearch: () => resetAndApply({ ...getValues(), name: undefined }),
    }
}
