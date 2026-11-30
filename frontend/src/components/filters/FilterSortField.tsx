import { useFormContext } from 'react-hook-form'
import SelectField, { type SelectOption } from '../form/SelectField.tsx'
import type { SearchableFilters } from './useFilterForm.ts'

interface FilterSortFieldProps {
    options: readonly SelectOption[]
    onChange: () => void
}

const FilterSortField = ({ options, onChange }: FilterSortFieldProps) => {
    const { register } = useFormContext<SearchableFilters>()

    return (
        <SelectField
            aria-label="Sort by"
            options={options}
            {...register('sort', { onChange })}
        />
    )
}

export default FilterSortField
