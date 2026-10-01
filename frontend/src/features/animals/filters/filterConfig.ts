import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
} from '../../../lib/constants.ts'
import type { AnimalSearchInput } from '../../../lib/validation.ts'

export const defaultFilters: AnimalSearchInput = {
    status: [],
    type: [],
    sex: [],
    location: [],
    friendlyWithGroups: [],
    age: [],
    size: [],
    sort: 'oldest',
}

export const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest arrivals' },
    { value: 'oldest', label: 'Longest in shelter' },
    { value: 'priceAsc', label: 'Price: low to high' },
    { value: 'priceDesc', label: 'Price: high to low' },
]

// Multi-choice filters; locations are too many for pills, so they get a dropdown
export const LIST_FILTERS = [
    { key: 'status', label: 'Status', options: ADOPTION_STATUS },
    { key: 'type', label: 'Type', options: ANIMAL_TYPES },
    { key: 'sex', label: 'Sex', options: ANIMAL_SEXES },
    { key: 'location', label: 'Location', options: ADOPTION_LOCATIONS },
    {
        key: 'friendlyWithGroups',
        label: 'Friendly with',
        options: FRIENDLY_GROUPS,
    },
    { key: 'age', label: 'Age', options: AGE_GROUPS },
    { key: 'size', label: 'Size', options: SIZE_GROUPS },
] as const

export const TOGGLE_FILTERS = [
    { key: 'isPlayful', label: 'Playful' },
    { key: 'isNeuteredOrSprayed', label: 'Neutered' },
] as const

export interface FilterChip<T = AnimalSearchInput> {
    id: string
    label: string
    description: string
    // The applied filters with just this one removed
    without: T
}

interface ListFilter<T> {
    key: keyof T & string
    label: string
}

// One removable chip per selected value of every multi-choice filter.
// Shared with the adoption request filters
export const getListFilterChips = <T extends object>(
    applied: T,
    filters: readonly ListFilter<T>[],
): FilterChip<T>[] =>
    filters.flatMap(({ key, label }) => {
        const values = (applied[key] as string[] | undefined) ?? []

        return values.map((value) => ({
            id: `${key}-${value}`,
            label: value,
            description: `${label}: ${value}`,
            without: {
                ...applied,
                [key]: values.filter((v) => v !== value),
            },
        }))
    })

// One removable chip per applied value
export const getFilterChips = (applied: AnimalSearchInput): FilterChip[] => {
    const chips = getListFilterChips(applied, LIST_FILTERS)

    for (const { key, label } of TOGGLE_FILTERS) {
        if (!applied[key]) continue

        chips.push({
            id: key,
            label,
            description: label,
            without: { ...applied, [key]: false },
        })
    }

    return chips
}
