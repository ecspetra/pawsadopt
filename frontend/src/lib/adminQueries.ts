import { queryOptions } from '@tanstack/react-query'
import type { AnimalType } from '@cat-shelter/shared'
import { apiGet } from './api.ts'
import type { AdoptionListItem, Animal } from './types.ts'

export const animalsQueryOptions = queryOptions({
    queryKey: ['animals'],
    queryFn: async () => {
        const res = await apiGet<{ data: { animals: Animal[] } }>('/animals')
        return res.data.animals
    },
})

export const animalsCountQueryOptions = (type?: AnimalType) =>
    queryOptions({
        queryKey: ['animals', 'count', type ?? 'all'],
        queryFn: async () => {
            const res = await apiGet<{ data: { animalsCount: number } }>(
                `/animals/count${type ? `?type=${type}` : ''}`,
            )
            return res.data.animalsCount
        },
    })

export const adoptionRequestsQueryOptions = queryOptions({
    queryKey: ['admin', 'adoptions'],
    queryFn: async () => {
        const res = await apiGet<{
            data: { adoptionRequests: AdoptionListItem[] }
        }>('/admin/adoptions')
        return res.data.adoptionRequests
    },
})
