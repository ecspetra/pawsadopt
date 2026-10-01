import { useQueryClient } from '@tanstack/react-query'

// Any change to a request shows up in the owner's list, the admin list, the admin counters
// and the animals' "Applied" flag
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
