import {
    type QueryClient,
    queryOptions,
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query'
import type { AuthUser } from '../lib/types.ts'
import {
    type EditProfileInput,
    type ForgotPasswordInput,
    isSameEmail,
    type LoginInput,
    type ResetPasswordInput,
    type SignupInput,
    type UpdatePasswordInput,
} from '../lib/validation.ts'
import {
    type ApiResponse,
    apiDelete,
    apiGet,
    apiPatch,
    apiPost,
    isApiErrorWithStatus,
} from './client.ts'
import { uploadImage } from './uploads.ts'

export const authKeys = {
    all: ['auth'] as const,
    me: ['auth', 'me'] as const,
}

export const currentUserQueryOptions = queryOptions({
    queryKey: authKeys.me,
    queryFn: async ({ signal }): Promise<AuthUser | null> => {
        try {
            const { data } = await apiGet<ApiResponse<{ user: AuthUser }>>(
                '/auth/me',
                signal,
            )
            return data.user
        } catch (error) {
            // Signed out is a valid state, not an error
            if (isApiErrorWithStatus(error, 401)) return null
            throw error
        }
    },
    retry: 1,
})

export const useCurrentUser = () => useQuery(currentUserQueryOptions)

/** Drops every cached query of the previous user and marks the session as signed out */
export const clearSession = (queryClient: QueryClient) => {
    queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== authKeys.all[0],
    })
    queryClient.setQueryData(authKeys.me, null)
}

const useRefreshCurrentUser = () => {
    const queryClient = useQueryClient()

    return () => queryClient.invalidateQueries({ queryKey: authKeys.me })
}

export const useLogin = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: (values: LoginInput) => apiPost('/auth/login', values),
        onSuccess: refreshCurrentUser,
    })
}

export const useGoogleLogin = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: (code: string) => apiPost('/auth/google', { code }),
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

export const useForgotPassword = () =>
    useMutation({
        mutationFn: (values: ForgotPasswordInput) =>
            apiPost('/auth/forgotPassword', values),
    })

export const useResetPassword = () =>
    useMutation({
        mutationFn: (values: ResetPasswordInput & { token: string }) =>
            apiPost('/auth/resetPassword', values),
    })

const useClearSessionOnSuccess = (mutationFn: () => Promise<unknown>) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: () => clearSession(queryClient),
    })
}

export const useLogout = () =>
    useClearSessionOnSuccess(() => apiPost('/auth/logout', {}))

export const useDeleteAccount = () =>
    useClearSessionOnSuccess(() => apiDelete('/auth/me'))

interface UpdateProfileVariables {
    values: EditProfileInput
    currentEmail: string
}

/**
 * Saves the name right away. A new email is only requested here: it takes
 * effect once confirmed from its inbox, so the pending address is returned.
 * The email request goes first, so a wrong password changes nothing.
 */
const updateProfile = async ({
    values: { firstName, lastName, email, currentPassword },
    currentEmail,
}: UpdateProfileVariables) => {
    let pendingEmail: string | undefined

    if (!isSameEmail(email, currentEmail)) {
        const { data } = await apiPost<ApiResponse<{ pendingEmail: string }>>(
            '/auth/me/email',
            { email, currentPassword: currentPassword || undefined },
        )
        pendingEmail = data.pendingEmail
    }

    await apiPatch('/auth/me', { firstName, lastName })

    return { pendingEmail }
}

export const useUpdateProfile = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: refreshCurrentUser,
    })
}

/** Applies an email change from the emailed link; works signed in or not */
export const useConfirmEmailChange = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: async (token: string) => {
            const { data } = await apiPost<ApiResponse<{ email: string }>>(
                '/auth/confirmEmail',
                { token },
            )
            return data.email
        },
        onSuccess: refreshCurrentUser,
    })
}

export const useUpdatePassword = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: ({ currentPassword, newPassword }: UpdatePasswordInput) =>
            apiPatch('/auth/me/password', { currentPassword, newPassword }),
        onSuccess: refreshCurrentUser,
    })
}

export const useUpdateProfileImage = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: async (file: File) => {
            const imgSrc = await uploadImage(file)
            await apiPatch('/auth/me/profileImage', { imgSrc })
        },
        onSuccess: refreshCurrentUser,
    })
}
