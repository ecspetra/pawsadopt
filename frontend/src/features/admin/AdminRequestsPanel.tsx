import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getAllAdoptionRequestsQueryOptions } from '../../lib/queries/adminQueries.ts'
import AsyncList from '../../components/ui/AsyncList.tsx'
import Pagination from '../../components/ui/Pagination.tsx'
import AdoptionRequestList from '../adoptionRequests/AdoptionRequestList.tsx'
import type { AdoptionRequestsSearchInput } from '../../lib/validation.ts'
import AdoptionRequestFilters from '../adoptionRequests/filters/AdoptionRequestFilters.tsx'

const REQUESTS_PER_PAGE = 6

const AdminRequestsPanel = () => {
    const [page, setPage] = useState(1)
    const [filters, setFilters] = useState<AdoptionRequestsSearchInput>({})
    const { data, isPending, error, isPlaceholderData } = useQuery({
        ...getAllAdoptionRequestsQueryOptions(filters, page, REQUESTS_PER_PAGE),
        placeholderData: keepPreviousData,
    })
    const totalPages = data?.pagination.totalPages ?? 0

    // New filters change the result set, so start from its first page
    const handleFiltersChange = (next: AdoptionRequestsSearchInput) => {
        setFilters(next)
        setPage(1)
    }

    return (
        <>
            <AdoptionRequestFilters
                filters={filters}
                onChange={handleFiltersChange}
            />
            <AsyncList
                items={data?.adoptionRequests}
                isPending={isPending}
                error={error}
                emptyMessage="No adoption requests found"
            >
                {(requests) => (
                    <AdoptionRequestList requests={requests} view="admin" />
                )}
            </AsyncList>
            {totalPages > 1 && (
                <Pagination
                    page={page}
                    totalPages={totalPages}
                    onChange={setPage}
                    isNextDisabled={isPlaceholderData}
                />
            )}
        </>
    )
}

export default AdminRequestsPanel
