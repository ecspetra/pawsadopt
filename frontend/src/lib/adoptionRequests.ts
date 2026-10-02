import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiDelete, apiPatch, apiPost } from './api.ts'
import type {
    AdoptionRequestInput,
    AnswerAdoptionRequestInput,
} from './validation.ts'

export const useInvalidateAdoptionRequests = () => {
    const queryClient = useQueryClient()

    return () =>
        Promise.all([
            queryClient.invalidateQueries({
                queryKey: ['adoptionRequests', 'me'],
            }),
            queryClient.invalidateQueries({
                queryKey: ['admin', 'adoptionRequests'],
            }),
            queryClient.invalidateQueries({
                queryKey: ['admin', 'statistics'],
            }),
            queryClient.invalidateQueries({ queryKey: ['animals'] }),
            queryClient.invalidateQueries({ queryKey: ['animal'] }),
        ])
}

export const createAdoptionRequest = (
    animalId: string,
    values: AdoptionRequestInput,
) => apiPost(`/animals/${animalId}/adoptionRequests`, values)

export const updateAdoptionRequest = (
    adoptionRequestId: string,
    values: AdoptionRequestInput,
) => apiPatch(`/adoptionRequests/me/${adoptionRequestId}`, values)

export const useAnswerAdoptionRequest = (adoptionRequestId: string) => {
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()

    return useMutation({
        mutationFn: (values: AnswerAdoptionRequestInput) =>
            apiPatch(`/admin/adoptionRequests/${adoptionRequestId}`, values),
        onSuccess: invalidateAdoptionRequests,
    })
}

export const useDeleteAdoptionRequest = (adoptionRequestId: string) => {
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()

    return useMutation({
        mutationFn: () =>
            apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
        onSuccess: invalidateAdoptionRequests,
    })
}
