import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { AdoptionListItem, Pagination } from '../types.ts'
import type { AdoptionRequestStatus } from '@cat-shelter/shared'

type getCurrentUserAdoptionRequestsResponse = {
    data: { adoptionRequests: AdoptionListItem[]; pagination: Pagination }
}

const getCurrentUserAdoptionRequestsUrl = (params: {
    status?: AdoptionRequestStatus
    page?: number
    limit?: number
}) => {
    const search = new URLSearchParams()
    if (params.status) search.set('status', params.status)
    if (params.page) search.set('page', String(params.page))
    if (params.limit) search.set('limit', String(params.limit))
    return `/adoptionRequests/me?${search}`
}

export const currentUserAdoptionRequestsQueryOptions = (
    status?: AdoptionRequestStatus,
    page = 1,
) =>
    queryOptions({
        queryKey: ['adoptionRequests', 'me', status ?? 'allStatuses', page],
        queryFn: async () => {
            const res = await apiGet<getCurrentUserAdoptionRequestsResponse>(
                getCurrentUserAdoptionRequestsUrl({ status, page }),
            )
            return res.data
        },
    })
