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

const animalsRoot = ['animals'] as const

export const animalKeys = {
    all: animalsRoot,
    list: (params: AnimalListParams) =>
        [...animalsRoot, 'list', params] as const,
    detail: (id: string) => [...animalsRoot, 'detail', id] as const,
    favorites: () => [...animalsRoot, 'favorites'] as const,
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
    queryKey: animalKeys.favorites(),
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
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: animalKeys.all }),
    })
}
