import type { ListFilter } from '../../../components/filters/ListFilterFields.tsx'
import type { Flag } from '../../../components/form/FlagPills.tsx'
import {
    type FilterChip,
    getListFilterChips,
    getToggleFilterChips,
} from '../../../components/filters/filterChips.ts'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_TYPES,
    type AnimalSortOption,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
} from '../../../lib/constants.ts'
import type { AnimalSearchInput } from '../../../lib/validation.ts'

export const DEFAULT_ANIMAL_FILTERS: AnimalSearchInput = {
    status: [],
    type: [],
    sex: [],
    location: [],
    friendlyWithGroups: [],
    age: [],
    size: [],
    sort: 'oldest',
}

export const ANIMAL_SORT_OPTIONS = [
    { value: 'newest', label: 'Newest arrivals' },
    { value: 'oldest', label: 'Longest in shelter' },
    { value: 'priceAsc', label: 'Price: low to high' },
    { value: 'priceDesc', label: 'Price: high to low' },
] as const satisfies readonly { value: AnimalSortOption; label: string }[]

export const ANIMAL_LIST_FILTERS = [
    { name: 'status', label: 'Status', options: ADOPTION_STATUS },
    { name: 'type', label: 'Type', options: ANIMAL_TYPES },
    { name: 'sex', label: 'Sex', options: ANIMAL_SEXES },
    {
        name: 'location',
        label: 'Location',
        options: ADOPTION_LOCATIONS,
        display: 'dropdown',
    },
    {
        name: 'friendlyWithGroups',
        label: 'Friendly with',
        options: FRIENDLY_GROUPS,
    },
    { name: 'age', label: 'Age', options: AGE_GROUPS },
    { name: 'size', label: 'Size', options: SIZE_GROUPS },
] as const satisfies readonly ListFilter<AnimalSearchInput>[]

export const ANIMAL_TOGGLE_FILTERS = [
    { name: 'isPlayful', label: 'Playful' },
    { name: 'isNeuteredOrSprayed', label: 'Neutered' },
] as const satisfies readonly Flag<AnimalSearchInput>[]

export const getAnimalFilterChips = (
    applied: AnimalSearchInput,
): FilterChip<AnimalSearchInput>[] => [
    ...getListFilterChips(applied, ANIMAL_LIST_FILTERS),
    ...getToggleFilterChips(applied, ANIMAL_TOGGLE_FILTERS),
]
