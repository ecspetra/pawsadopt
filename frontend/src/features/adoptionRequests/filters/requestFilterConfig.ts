import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ANIMAL_TYPES,
} from '../../../lib/constants.ts'
import type { AdoptionRequestsSearchInput } from '../../../lib/validation.ts'
import {
    type FilterChip,
    getListFilterChips,
} from '../../animals/filters/filterConfig.ts'

export const defaultRequestFilters: AdoptionRequestsSearchInput = {
    status: [],
    type: [],
    location: [],
    sort: 'newest',
}

export const REQUEST_SORT_OPTIONS = [
    { value: 'newest', label: 'Newest first' },
    { value: 'oldest', label: 'Oldest first' },
]

// Locations are too many for pills, so they get a dropdown
export const REQUEST_LIST_FILTERS = [
    {
        key: 'status',
        label: 'Request status',
        options: ADOPTION_REQUEST_STATUS,
    },
    { key: 'type', label: 'Animal type', options: ANIMAL_TYPES },
    { key: 'location', label: 'Location', options: ADOPTION_LOCATIONS },
] as const

export const getRequestFilterChips = (
    applied: AdoptionRequestsSearchInput,
): FilterChip<AdoptionRequestsSearchInput>[] =>
    getListFilterChips(applied, REQUEST_LIST_FILTERS)
