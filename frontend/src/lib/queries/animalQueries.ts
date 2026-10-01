import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { AnimalSearchInput, AnimalSortByInput } from '../validation.ts'
import type { Animal, FavoriteListItem, Pagination } from '../types.ts'

export const getAllAnimalsQueryOptions = (
    filters: AnimalSearchInput = {},
    page = 1,
    limit: number,
    sort?: AnimalSortByInput,
) =>
    queryOptions({
        queryKey: ['animals', filters, page, limit, sort],
        queryFn: async ({ signal }) => {
            const params = new URLSearchParams()

            Object.entries(filters).forEach(([key, value]) => {
                if (Array.isArray(value)) {
                    value.forEach((item) => params.append(key, item))
                } else if (value) {
                    params.set(key, String(value))
                }
            })

            params.set('page', String(page))
            params.set('limit', String(limit))
            if (sort) {
                params.set('sortBy', sort.sortBy)
                params.set('order', sort.order)
            }

            const res = await apiGet<{
                data: { result: Animal[]; pagination: Pagination }
            }>(`/animals?${params}`, signal)
            return res.data
        },
        placeholderData: keepPreviousData,
    })

export const animalPageQueryOptions = (id: string) =>
    queryOptions({
        queryKey: ['animal', id],
        queryFn: async () => {
            const res = await apiGet<{
                data: {
                    animal: Animal
                }
            }>(`/animals/${id}`)
            return res.data.animal
        },
    })

export const favoriteAnimalsQueryOptions = queryOptions({
    queryKey: ['favorite'],
    queryFn: async ({ signal }) => {
        const res = await apiGet<{ data: { favorite: FavoriteListItem[] } }>(
            '/favorite',
            signal,
        )
        return res.data.favorite.map((item) => item.animal)
    },
})
