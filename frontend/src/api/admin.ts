import { queryOptions } from '@tanstack/react-query'
import type { AdminStatistics } from '../lib/types.ts'
import { type ApiResponse, apiGet } from './client.ts'

export const adminKeys = {
    statistics: ['admin', 'statistics'] as const,
}

export const adminStatisticsQueryOptions = queryOptions({
    queryKey: adminKeys.statistics,
    queryFn: async ({ signal }) => {
        const { data } = await apiGet<
            ApiResponse<{ statistics: AdminStatistics }>
        >('/admin/statistics', signal)
        return data.statistics
    },
})
