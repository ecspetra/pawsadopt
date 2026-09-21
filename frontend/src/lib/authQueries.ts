import { queryOptions } from '@tanstack/react-query'
import { ApiError, apiGet } from './api.ts'
import type { AuthUser } from './types.ts'

export const currentUserQueryOptions = queryOptions({
    queryKey: ['auth', 'me'],
    queryFn: async ({ signal }) => {
        try {
            const res = await apiGet<{ data: { user: AuthUser } }>(
                '/auth/me',
                signal,
            )
            return res.data.user
        } catch (error) {
            // 401 — это не сбой, а «пользователь не залогинен»
            if (error instanceof ApiError && error.status === 401) {
                return null
            }
            throw error
        }
    },
    retry: 1,
})
