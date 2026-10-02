import type { SortingState } from '@tanstack/react-table'

export interface SortParams<TField extends string> {
    sortBy: TField
    order: 'asc' | 'desc'
}

export const toSortParams = <TField extends string>(
    sorting: SortingState,
): SortParams<TField> | undefined => {
    const [column] = sorting
    if (!column) return undefined

    return {
        sortBy: column.id as TField,
        order: column.desc ? 'desc' : 'asc',
    }
}
