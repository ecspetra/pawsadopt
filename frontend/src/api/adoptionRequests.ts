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

export const adoptionRequestKeys = {
    all: ['adoptionRequests'] as const,
    mine: (params: MyAdoptionRequestsParams) =>
        ['adoptionRequests', 'mine', params] as const,
    admin: (params: AdminAdoptionRequestsParams) =>
        ['adoptionRequests', 'admin', params] as const,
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

/**
 * A request changes the applicant's lists, the admin statistics and the
 * "already applied" flag shown on animal lists, details and favorites
 */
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

export const useCreateAdoptionRequest = (animalId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (values: AdoptionRequestInput) =>
            apiPost(`/animals/${animalId}/adoptionRequests`, values),
        // The applicant is sent to another page right away: mark data stale instead of refetching the page being left
        onSuccess: () => invalidateAdoptionRequestData(queryClient, 'none'),
    })
}

export const useUpdateAdoptionRequest = (adoptionRequestId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (values: AdoptionRequestInput) =>
            apiPatch(`/adoptionRequests/me/${adoptionRequestId}`, values),
        onSuccess: () => invalidateAdoptionRequestData(queryClient),
    })
}

export const useAnswerAdoptionRequest = (adoptionRequestId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (values: AnswerAdoptionRequestInput) =>
            apiPatch(`/admin/adoptionRequests/${adoptionRequestId}`, values),
        onSuccess: () => invalidateAdoptionRequestData(queryClient),
    })
}

export const useDeleteAdoptionRequest = (adoptionRequestId: string) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () =>
            apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
        onSuccess: () => invalidateAdoptionRequestData(queryClient),
    })
}
