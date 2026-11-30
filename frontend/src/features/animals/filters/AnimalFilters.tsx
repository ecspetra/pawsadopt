import {
    type AnimalSearchInput,
    animalSearchSchema,
} from '../../../lib/validation.ts'
import { useZodForm } from '../../../hooks/useZodForm.ts'
import FilterBar from '../../../components/filters/FilterBar.tsx'
import ListFilterFields from '../../../components/filters/ListFilterFields.tsx'
import CheckboxPillGroup from '../../../components/form/CheckboxPillGroup.tsx'
import FlagPills from '../../../components/form/FlagPills.tsx'
import {
    ANIMAL_LIST_FILTERS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TOGGLE_FILTERS,
    DEFAULT_ANIMAL_FILTERS,
    getAnimalFilterChips,
} from './animalFilterConfig.ts'

interface AnimalFiltersProps {
    filters: AnimalSearchInput
    onChange: (filters: AnimalSearchInput) => void
    variant?: 'page' | 'panel'
}

const AnimalFilters = ({ filters, onChange, variant }: AnimalFiltersProps) => {
    const form = useZodForm(animalSearchSchema, {
        defaultValues: DEFAULT_ANIMAL_FILTERS,
    })

    return (
        <FilterBar
            form={form}
            defaultValues={DEFAULT_ANIMAL_FILTERS}
            filters={filters}
            onChange={onChange}
            chips={getAnimalFilterChips(filters)}
            searchLabel="Search by name"
            sortOptions={ANIMAL_SORT_OPTIONS}
            variant={variant}
        >
            <ListFilterFields<AnimalSearchInput>
                filters={ANIMAL_LIST_FILTERS}
            />
            <CheckboxPillGroup legend="Features">
                <FlagPills<AnimalSearchInput> flags={ANIMAL_TOGGLE_FILTERS} />
            </CheckboxPillGroup>
        </FilterBar>
    )
}

export default AnimalFilters
