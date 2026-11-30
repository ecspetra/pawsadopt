import { useState } from 'react'

export const usePaginatedFilters = <T>(initialFilters: T) => {
    const [filters, setFilterState] = useState(initialFilters)
    const [page, setPage] = useState(1)

    const setFilters = (next: T) => {
        setFilterState(next)
        setPage(1)
    }

    const clampPage = (totalPages: number | undefined) => {
        if (totalPages && page > totalPages) setPage(totalPages)
    }

    return { filters, setFilters, page, setPage, clampPage }
}
