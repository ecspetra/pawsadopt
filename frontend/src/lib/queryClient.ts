import { QueryClient } from '@tanstack/react-query'
import { isNotFoundError } from './isNotFound.ts'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: (failureCount, error) =>
                !isNotFoundError(error) && failureCount < 3,
        },
    },
})
