import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AdoptionRequestsSearchInput,
    adoptionRequestsSearchSchema,
} from '../../../lib/validation.ts'
import FilterBar from '../../../components/filters/FilterBar.tsx'
import ListFilterFields from '../../../components/filters/ListFilterFields.tsx'
import { useFilterForm } from '../../../components/filters/useFilterForm.ts'
import SearchField from '../../../components/form/SearchField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import {
    DEFAULT_REQUEST_FILTERS,
    getRequestFilterChips,
    REQUEST_LIST_FILTERS,
    REQUEST_SORT_OPTIONS,
} from './adoptionRequestFilterConfig.ts'

interface AdoptionRequestFiltersProps {
    filters: AdoptionRequestsSearchInput
    onChange: (filters: AdoptionRequestsSearchInput) => void
}

const AdoptionRequestFilters = ({
    filters,
    onChange,
}: AdoptionRequestFiltersProps) => {
    const form = useForm<AdoptionRequestsSearchInput>({
        resolver: zodResolver(adoptionRequestsSearchSchema),
        defaultValues: DEFAULT_REQUEST_FILTERS,
    })
    const controls = useFilterForm(form, {
        defaultValues: DEFAULT_REQUEST_FILTERS,
        filters,
        onChange,
    })
    const search = useWatch({ control: form.control, name: 'name' })
    const {
        register,
        formState: { errors },
    } = form

    return (
        <FilterBar
            form={form}
            controls={controls}
            chips={getRequestFilterChips(filters)}
            search={
                <SearchField
                    aria-label="Search by animal name"
                    placeholder="Search by animal name..."
                    error={errors.name?.message}
                    className="flex-auto grow-0 lg:flex-[40%]"
                    hasValue={!!search}
                    onClear={controls.clearSearch}
                    {...register('name')}
                />
            }
            sort={
                <SelectField
                    aria-label="Sort by"
                    options={REQUEST_SORT_OPTIONS}
                    {...register('sort', {
                        onChange: () => controls.submit(),
                    })}
                />
            }
        >
            <ListFilterFields<AdoptionRequestsSearchInput>
                filters={REQUEST_LIST_FILTERS}
            />
        </FilterBar>
    )
}

export default AdoptionRequestFilters
