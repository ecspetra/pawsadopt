import type { SortingState } from '@tanstack/react-table'

export interface SortParams<TField extends string> {
    sortBy: TField
    order: 'asc' | 'desc'
}

// Tables sort by one column at a time, the API takes it as sortBy + order.
// Column ids must match the API's sortBy values, TField only narrows the type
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
