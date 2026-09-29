import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { AdoptionListItem, Animal, Pagination } from '../types.ts'
import type { AdoptionRequestStatus } from '../constants.ts'

export const animalsQueryOptions = queryOptions({
    queryKey: ['animals'],
    queryFn: async () => {
        const res = await apiGet<{ data: { result: Animal[] } }>('/animals')
        return res.data.result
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
                        catsAdoptionRequestsCount: number
                        dogsCount: number
                        dogsAdoptionRequestsCount: number
                        pendingAdoptionRequestsCount: number
                    }
                }
            }>('/admin/statistics')
            return res.data.statistics
        },
    })

type getAllAdoptionRequestsResponse = {
    data: { adoptionRequests: AdoptionListItem[]; pagination: Pagination }
}

const getAllAdoptionRequestsUrl = (params: {
    status?: AdoptionRequestStatus
    userId?: string
    page?: number
    limit?: number
}) => {
    const search = new URLSearchParams()
    if (params.status) search.set('status', params.status)
    if (params.userId) search.set('userId', params.userId)
    if (params.page) search.set('page', String(params.page))
    if (params.limit) search.set('limit', String(params.limit))
    return `/admin/adoptionRequests?${search}`
}

export const getAllAdoptionRequestsQueryOptions = (
    status?: AdoptionRequestStatus,
    userId?: string,
    page = 1,
) =>
    queryOptions({
        queryKey: [
            'admin',
            'adoptionRequests',
            status ?? 'allStatuses',
            userId ?? 'allUsers',
            page,
        ],
        queryFn: async () => {
            const res = await apiGet<getAllAdoptionRequestsResponse>(
                getAllAdoptionRequestsUrl({ status, userId, page }),
            )
            return res.data
        },
    })
