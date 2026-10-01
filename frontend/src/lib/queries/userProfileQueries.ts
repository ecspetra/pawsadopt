import { infiniteQueryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { AdoptionListItem, Pagination } from '../types.ts'
import type { AdoptionRequestStatus } from '../constants.ts'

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
    limit?: number,
) =>
    infiniteQueryOptions({
        queryKey: ['adoptionRequests', 'me', status ?? 'allStatuses', limit],
        queryFn: async ({ pageParam }) => {
            const res = await apiGet<getCurrentUserAdoptionRequestsResponse>(
                getCurrentUserAdoptionRequestsUrl({
                    status,
                    page: pageParam,
                    limit,
                }),
            )
            return res.data
        },
        initialPageParam: 1,
        getNextPageParam: ({ pagination }) =>
            pagination.page < pagination.totalPages
                ? pagination.page + 1
                : undefined,
    })
