import { type BaseSyntheticEvent, useState } from 'react'
import type { FieldValues, UseFormReturn } from 'react-hook-form'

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
    filters: T
    onChange: (filters: T) => void
}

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
        close: () => {
            reset({ ...defaultValues, ...filters, name: getValues().name })
            setIsOpen(false)
        },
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
