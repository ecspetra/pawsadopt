import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { LoginInput, SignupInput } from '@cat-shelter/shared'
import { apiPost } from './api.ts'
import { currentUserQueryOptions } from './authQueries.ts'

export const useCurrentUser = () => useQuery(currentUserQueryOptions)

// Возвращаем промис, чтобы мутация оставалась в isPending,
// пока текущий пользователь не обновится
const useRefreshCurrentUser = () => {
    const queryClient = useQueryClient()

    return () =>
        queryClient.invalidateQueries({
            queryKey: currentUserQueryOptions.queryKey,
        })
}

export const useLogin = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: (values: LoginInput) => apiPost('/auth/login', values),
        onSuccess: refreshCurrentUser,
    })
}

export const useSignup = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: (values: SignupInput) => apiPost('/auth/signup', values),
        onSuccess: refreshCurrentUser,
    })
}

export const useLogout = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => apiPost('/auth/logout', {}),
        onSuccess: () => {
            // Данные предыдущего пользователя не должны остаться в кеше
            queryClient.removeQueries({
                predicate: (query) => query.queryKey[0] !== 'auth',
            })
            queryClient.setQueryData(currentUserQueryOptions.queryKey, null)
        },
    })
}
