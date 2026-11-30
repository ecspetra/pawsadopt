import {
    infiniteQueryOptions,
    type InvalidateQueryFilters,
    keepPreviousData,
    type QueryClient,
    queryOptions,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query'
import type { AdoptionRequestStatus } from '../lib/constants.ts'
import type { AdoptionRequest, PaginationInfo } from '../lib/types.ts'
import type {
    AdoptionRequestInput,
    AdoptionRequestsSearchInput,
    AnswerAdoptionRequestInput,
} from '../lib/validation.ts'
import { adminKeys } from './admin.ts'
import { animalKeys } from './animals.ts'
import {
    type ApiResponse,
    apiDelete,
    apiGet,
    apiPatch,
    apiPost,
    toSearchParams,
} from './client.ts'

interface AdoptionRequestsPage {
    adoptionRequests: AdoptionRequest[]
    pagination: PaginationInfo
}

export interface MyAdoptionRequestsParams {
    status?: AdoptionRequestStatus
    limit: number
}

export interface AdminAdoptionRequestsParams {
    filters: AdoptionRequestsSearchInput
    page: number
    limit: number
}

const adoptionRequestsRoot = ['adoptionRequests'] as const

export const adoptionRequestKeys = {
    all: adoptionRequestsRoot,
    mine: (params: MyAdoptionRequestsParams) =>
        [...adoptionRequestsRoot, 'mine', params] as const,
    admin: (params: AdminAdoptionRequestsParams) =>
        [...adoptionRequestsRoot, 'admin', params] as const,
}

export const myAdoptionRequestsQueryOptions = ({
    status,
    limit,
}: MyAdoptionRequestsParams) =>
    infiniteQueryOptions({
        queryKey: adoptionRequestKeys.mine({ status, limit }),
        queryFn: async ({ pageParam, signal }) => {
            const search = toSearchParams({ status, page: pageParam, limit })
            const { data } = await apiGet<ApiResponse<AdoptionRequestsPage>>(
                `/adoptionRequests/me?${search}`,
                signal,
            )
            return data
        },
        initialPageParam: 1,
        getNextPageParam: ({ pagination }) =>
            pagination.page < pagination.totalPages
                ? pagination.page + 1
                : undefined,
    })

export const adminAdoptionRequestsQueryOptions = (
    params: AdminAdoptionRequestsParams,
) =>
    queryOptions({
        queryKey: adoptionRequestKeys.admin(params),
        queryFn: async ({ signal }) => {
            const { filters, page, limit } = params
            const search = toSearchParams({ ...filters, page, limit })
            const { data } = await apiGet<ApiResponse<AdoptionRequestsPage>>(
                `/admin/adoptionRequests?${search}`,
                signal,
            )
            return data
        },
        placeholderData: keepPreviousData,
    })

const invalidateAdoptionRequestData = (
    queryClient: QueryClient,
    refetchType?: InvalidateQueryFilters['refetchType'],
) =>
    Promise.all(
        [adoptionRequestKeys.all, adminKeys.statistics, animalKeys.all].map(
            (queryKey) =>
                queryClient.invalidateQueries({ queryKey, refetchType }),
        ),
    )

const useAdoptionRequestMutation = <TVariables = void>(
    mutationFn: (variables: TVariables) => Promise<unknown>,
    refetchType?: InvalidateQueryFilters['refetchType'],
) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: () =>
            invalidateAdoptionRequestData(queryClient, refetchType),
    })
}

export const useCreateAdoptionRequest = (animalId: string) =>
    useAdoptionRequestMutation(
        (values: AdoptionRequestInput) =>
            apiPost(`/animals/${animalId}/adoptionRequests`, values),
        'none',
    )

export const useUpdateAdoptionRequest = (adoptionRequestId: string) =>
    useAdoptionRequestMutation((values: AdoptionRequestInput) =>
        apiPatch(`/adoptionRequests/me/${adoptionRequestId}`, values),
    )

export const useAnswerAdoptionRequest = (adoptionRequestId: string) =>
    useAdoptionRequestMutation((values: AnswerAdoptionRequestInput) =>
        apiPatch(`/admin/adoptionRequests/${adoptionRequestId}`, values),
    )

export const useDeleteAdoptionRequest = (adoptionRequestId: string) =>
    useAdoptionRequestMutation(() =>
        apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
    )
