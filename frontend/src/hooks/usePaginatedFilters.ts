import { useState } from 'react'

/** Filters of a paginated list together with the current page. New filters start from the first page */
export const usePaginatedFilters = <T>(initialFilters: T) => {
    const [filters, setFilterState] = useState(initialFilters)
    const [page, setPage] = useState(1)

    const setFilters = (next: T) => {
        setFilterState(next)
        setPage(1)
    }

    /**
     * Call during render with the latest page count. Steps back when the
     * current page no longer exists, e.g. after its last item was answered
     * or removed (adjusting state while rendering avoids an extra effect pass)
     */
    const clampPage = (totalPages: number | undefined) => {
        if (totalPages && page > totalPages) setPage(totalPages)
    }

    return { filters, setFilters, page, setPage, clampPage }
}
