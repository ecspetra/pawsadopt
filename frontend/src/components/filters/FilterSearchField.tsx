import { useFormContext, useWatch } from 'react-hook-form'
import SearchField from '../form/SearchField.tsx'
import type { SearchableFilters } from './useFilterForm.ts'

interface FilterSearchFieldProps {
    label: string
    onClear: () => void
}

const FilterSearchField = ({ label, onClear }: FilterSearchFieldProps) => {
    const { register, control, getFieldState, formState } =
        useFormContext<SearchableFilters>()
    const search = useWatch({ control, name: 'name' })

    return (
        <SearchField
            aria-label={label}
            placeholder={`${label}...`}
            error={getFieldState('name', formState).error?.message}
            className="w-full sm:w-auto sm:flex-auto sm:grow-0 lg:flex-[40%]"
            hasValue={Boolean(search)}
            onClear={onClear}
            {...register('name')}
        />
    )
}

export default FilterSearchField
