import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiDelete, apiPost } from './api.ts'
import { favoriteAnimalsQueryOptions } from './queries/animalQueries.ts'

const useRefreshFavorites = () => {
    const queryClient = useQueryClient()

    return () =>
        Promise.all([
            queryClient.invalidateQueries({
                queryKey: favoriteAnimalsQueryOptions.queryKey,
            }),
            queryClient.invalidateQueries({ queryKey: ['animals'] }),
            queryClient.invalidateQueries({ queryKey: ['animal'] }),
        ])
}

export const useFavorite = (isAnimalInFavorite = false) => {
    const refreshFavorites = useRefreshFavorites()

    return useMutation({
        mutationFn: (animalId: string) =>
            isAnimalInFavorite
                ? apiDelete(`/favorite/${animalId}`)
                : apiPost('/favorite', { id: animalId }),

        onSuccess: refreshFavorites,
    })
}
