import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { authKeys, clearSession } from './auth.ts'
import { isApiErrorWithStatus, isClientError } from './client.ts'

const signOutOnUnauthorized = (error: Error) => {
    if (
        isApiErrorWithStatus(error, 401) &&
        queryClient.getQueryData(authKeys.me)
    ) {
        clearSession(queryClient)
    }
}

export const queryClient: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: signOutOnUnauthorized }),
    mutationCache: new MutationCache({ onError: signOutOnUnauthorized }),
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: (failureCount, error) =>
                !isClientError(error) && failureCount < 3,
        },
    },
})
