import {
    keepPreviousData,
    queryOptions,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query'
import type {
    AnimalWithUserState,
    FavoriteListItem,
    PaginationInfo,
} from '../lib/types.ts'
import type { AnimalSearchInput, AnimalSortByInput } from '../lib/validation.ts'
import {
    type ApiResponse,
    apiDelete,
    apiGet,
    apiPost,
    toSearchParams,
} from './client.ts'

export interface AnimalListParams {
    filters: AnimalSearchInput
    page: number
    limit: number
    sort?: AnimalSortByInput
}

/** Everything animal-related lives under one root so a single invalidation refreshes lists, details and favorites */
export const animalKeys = {
    all: ['animals'] as const,
    list: (params: AnimalListParams) => ['animals', 'list', params] as const,
    detail: (id: string) => ['animals', 'detail', id] as const,
    favorites: ['animals', 'favorites'] as const,
}

export const animalsQueryOptions = (params: AnimalListParams) =>
    queryOptions({
        queryKey: animalKeys.list(params),
        queryFn: async ({ signal }) => {
            const { filters, page, limit, sort } = params
            const search = toSearchParams({
                ...filters,
                page,
                limit,
                sortBy: sort?.sortBy,
                order: sort?.order,
            })

            const { data } = await apiGet<
                ApiResponse<{
                    result: AnimalWithUserState[]
                    pagination: PaginationInfo
                }>
            >(`/animals?${search}`, signal)
            return data
        },
        placeholderData: keepPreviousData,
    })

export const animalQueryOptions = (id: string) =>
    queryOptions({
        queryKey: animalKeys.detail(id),
        queryFn: async ({ signal }) => {
            const { data } = await apiGet<
                ApiResponse<{ animal: AnimalWithUserState }>
            >(`/animals/${id}`, signal)
            return data.animal
        },
    })

export const favoriteAnimalsQueryOptions = queryOptions({
    queryKey: animalKeys.favorites,
    queryFn: async ({ signal }) => {
        const { data } = await apiGet<
            ApiResponse<{ favorite: FavoriteListItem[] }>
        >('/favorite', signal)
        return data.favorite.map((item) => item.animal)
    },
})

export const useToggleFavorite = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            animalId,
            isFavorite,
        }: {
            animalId: string
            isFavorite: boolean
        }) =>
            isFavorite
                ? apiDelete(`/favorite/${animalId}`)
                : apiPost('/favorite', { id: animalId }),
        // Keeps the button disabled until every list shows the new state
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: animalKeys.all }),
    })
}
