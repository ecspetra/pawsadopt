import { queryOptions } from '@tanstack/react-query'
import { apiGet } from '../api.ts'
import type { Animal, FavoriteListItem } from '../types.ts'

export const adoptableAnimalsQueryOptions = queryOptions({
    queryKey: ['animals', 'adoptable'],
    queryFn: async ({ signal }) => {
        const res = await apiGet<{ data: { result: Animal[] } }>(
            '/animals?status=Available&status=Pending',
            signal,
        )
        return res.data.result
    },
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
