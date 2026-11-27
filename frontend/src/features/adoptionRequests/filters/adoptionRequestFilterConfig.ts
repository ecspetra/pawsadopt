import type { ListFilter } from '../../../components/filters/ListFilterFields.tsx'
import {
    type FilterChip,
    getListFilterChips,
} from '../../../components/filters/filterChips.ts'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    type AdoptionRequestsSortOption,
    ANIMAL_TYPES,
} from '../../../lib/constants.ts'
import type { AdoptionRequestsSearchInput } from '../../../lib/validation.ts'

export const DEFAULT_REQUEST_FILTERS: AdoptionRequestsSearchInput = {
    status: [],
    type: [],
    location: [],
    sort: 'newest',
}

export const REQUEST_SORT_OPTIONS = [
    { value: 'newest', label: 'Newest first' },
    { value: 'oldest', label: 'Oldest first' },
] as const satisfies readonly {
    value: AdoptionRequestsSortOption
    label: string
}[]

export const REQUEST_LIST_FILTERS = [
    {
        name: 'status',
        label: 'Request status',
        options: ADOPTION_REQUEST_STATUS,
    },
    { name: 'type', label: 'Animal type', options: ANIMAL_TYPES },
    {
        name: 'location',
        label: 'Location',
        options: ADOPTION_LOCATIONS,
        display: 'dropdown',
    },
] as const satisfies readonly ListFilter<AdoptionRequestsSearchInput>[]

export const getRequestFilterChips = (
    applied: AdoptionRequestsSearchInput,
): FilterChip<AdoptionRequestsSearchInput>[] =>
    getListFilterChips(applied, REQUEST_LIST_FILTERS)
