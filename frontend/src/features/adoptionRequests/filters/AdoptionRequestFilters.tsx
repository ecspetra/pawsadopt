import {
    type AdoptionRequestsSearchInput,
    adoptionRequestsSearchSchema,
} from '../../../lib/validation.ts'
import { useZodForm } from '../../../hooks/useZodForm.ts'
import FilterBar from '../../../components/filters/FilterBar.tsx'
import ListFilterFields from '../../../components/filters/ListFilterFields.tsx'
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
    const form = useZodForm(adoptionRequestsSearchSchema, {
        defaultValues: DEFAULT_REQUEST_FILTERS,
    })

    return (
        <FilterBar
            form={form}
            defaultValues={DEFAULT_REQUEST_FILTERS}
            filters={filters}
            onChange={onChange}
            chips={getRequestFilterChips(filters)}
            searchLabel="Search by animal name"
            sortOptions={REQUEST_SORT_OPTIONS}
        >
            <ListFilterFields<AdoptionRequestsSearchInput>
                filters={REQUEST_LIST_FILTERS}
            />
        </FilterBar>
    )
}

export default AdoptionRequestFilters
