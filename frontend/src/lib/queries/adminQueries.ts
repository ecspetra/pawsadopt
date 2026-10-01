import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { AdoptionListItem, Pagination } from '../types.ts'
import type { AdoptionRequestsSearchInput } from '../validation.ts'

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
    filters?: AdoptionRequestsSearchInput
    page?: number
    limit?: number
}) => {
    const search = new URLSearchParams()
    if (params.filters) {
        Object.entries(params.filters).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach((item) => search.append(key, item))
            } else if (value) {
                search.set(key, String(value))
            }
        })
    }
    if (params.page) search.set('page', String(params.page))
    if (params.limit) search.set('limit', String(params.limit))
    return `/admin/adoptionRequests?${search}`
}

export const getAllAdoptionRequestsQueryOptions = (
    filters?: AdoptionRequestsSearchInput,
    page = 1,
    limit?: number,
) =>
    queryOptions({
        queryKey: ['admin', 'adoptionRequests', filters, page, limit],
        queryFn: async () => {
            const res = await apiGet<getAllAdoptionRequestsResponse>(
                getAllAdoptionRequestsUrl({ filters, page, limit }),
            )
            return res.data
        },
    })
