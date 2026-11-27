export interface FilterChip<T> {
    id: string
    label: string
    description: string
    /** The applied filters with this chip removed */
    without: T
}

interface ChipSource<T> {
    name: keyof T & string
    label: string
}

const isString = (value: unknown): value is string => typeof value === 'string'

/** One chip per selected value of each multi-value filter */
export const getListFilterChips = <T extends object>(
    applied: T,
    filters: readonly ChipSource<T>[],
): FilterChip<T>[] =>
    filters.flatMap(({ name, label }) => {
        const selected = applied[name]
        const values = Array.isArray(selected) ? selected.filter(isString) : []

        return values.map((value) => ({
            id: `${name}-${value}`,
            label: value,
            description: `${label}: ${value}`,
            without: {
                ...applied,
                [name]: values.filter((v) => v !== value),
            },
        }))
    })

/** One chip per enabled on/off filter */
export const getToggleFilterChips = <T extends object>(
    applied: T,
    filters: readonly ChipSource<T>[],
): FilterChip<T>[] =>
    filters
        .filter(({ name }) => applied[name] === true)
        .map(({ name, label }) => ({
            id: name,
            label,
            description: label,
            without: { ...applied, [name]: false },
        }))
