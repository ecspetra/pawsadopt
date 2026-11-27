import { useQuery } from '@tanstack/react-query'
import { adminAdoptionRequestsQueryOptions } from '../../api/adoptionRequests.ts'
import { ADOPTION_REQUESTS_PER_PAGE } from '../../lib/constants.ts'
import type { AdoptionRequestsSearchInput } from '../../lib/validation.ts'
import { usePaginatedFilters } from '../../hooks/usePaginatedFilters.ts'
import AsyncList from '../../components/ui/AsyncList.tsx'
import Pagination from '../../components/ui/Pagination.tsx'
import AdoptionRequestList from '../adoptionRequests/AdoptionRequestList.tsx'
import AdoptionRequestFilters from '../adoptionRequests/filters/AdoptionRequestFilters.tsx'

const AdminRequestsPanel = () => {
    const { filters, setFilters, page, setPage, clampPage } =
        usePaginatedFilters<AdoptionRequestsSearchInput>({})
    const { data, isPending, error, isPlaceholderData } = useQuery(
        adminAdoptionRequestsQueryOptions({
            filters,
            page,
            limit: ADOPTION_REQUESTS_PER_PAGE,
        }),
    )
    clampPage(data?.pagination.totalPages)

    return (
        <>
            <AdoptionRequestFilters filters={filters} onChange={setFilters} />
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
            <Pagination
                page={page}
                totalPages={data?.pagination.totalPages ?? 0}
                onChange={setPage}
                isNextDisabled={isPlaceholderData}
            />
        </>
    )
}

export default AdminRequestsPanel
