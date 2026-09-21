import { queryOptions } from '@tanstack/react-query'
import { apiGet } from './api.ts'
import type { Animal } from './types.ts'

export const adoptableAnimalsQueryOptions = queryOptions({
    queryKey: ['animals', 'adoptable'],
    queryFn: async ({ signal }) => {
        const res = await apiGet<{ data: { animals: Animal[] } }>(
            '/animals?status=Available&status=Pending',
            signal,
        )
        return res.data.animals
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
