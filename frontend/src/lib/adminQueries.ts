import { queryOptions } from '@tanstack/react-query'
import { apiGet } from './api.ts'
import type {
    AdoptionListItem,
    AdoptionRequestStatus,
    Animal,
    Pagination,
} from './types.ts'

export const animalsQueryOptions = queryOptions({
    queryKey: ['animals'],
    queryFn: async () => {
        const res = await apiGet<{ data: { animals: Animal[] } }>('/animals')
        return res.data.animals
    },
})

type AdoptionRequestsResponse = {
    data: { adoptionRequests: AdoptionListItem[]; pagination: Pagination }
}

const adoptionRequestsUrl = (params: {
    status?: AdoptionRequestStatus
    page?: number
    limit?: number
}) => {
    const search = new URLSearchParams()
    if (params.status) search.set('status', params.status)
    if (params.page) search.set('page', String(params.page))
    if (params.limit) search.set('limit', String(params.limit))
    return `/admin/adoptionRequests?${search}`
}

export const adoptionRequestsQueryOptions = (
    status?: AdoptionRequestStatus,
    page = 1,
) =>
    queryOptions({
        queryKey: ['admin', 'adoptionRequests', status ?? 'all', page],
        queryFn: async () => {
            const res = await apiGet<AdoptionRequestsResponse>(
                adoptionRequestsUrl({ status, page }),
            )
            return res.data
        },
    })

export const adminStatisticsOptions = () =>
    queryOptions({
        queryKey: ['admin', 'statistics'],
        queryFn: async () => {
            const res = await apiGet<{
                data: {
                    statistics: {
                        allAnimalsCount: number
                        catsCount: number
                        dogsCount: number
                        pendingAdoptionRequestsCount: number
                    }
                }
            }>('/admin/statistics')
            console.log(res.data)
            return res.data.statistics
        },
    })
