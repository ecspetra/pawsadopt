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
            if (isApiErrorWithStatus(error, 401)) return null
            throw error
        }
    },
    retry: 1,
})

export const useCurrentUser = () => useQuery(currentUserQueryOptions)

export const clearSession = (queryClient: QueryClient) => {
    queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== authKeys.all[0],
    })
    queryClient.setQueryData(authKeys.me, null)
}

const useCurrentUserMutation = <TVariables = void, TData = unknown>(
    mutationFn: (variables: TVariables) => Promise<TData>,
) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: authKeys.me }),
    })
}

const useClearSessionMutation = <TVariables = void>(
    mutationFn: (variables: TVariables) => Promise<unknown>,
) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: () => clearSession(queryClient),
    })
}

export const useLogin = () =>
    useCurrentUserMutation((values: LoginInput) =>
        apiPost('/auth/login', values),
    )

export const useGoogleLogin = () =>
    useCurrentUserMutation((code: string) => apiPost('/auth/google', { code }))

export const useSignup = () =>
    useCurrentUserMutation((values: SignupInput) =>
        apiPost('/auth/signup', values),
    )

export const useForgotPassword = () =>
    useMutation({
        mutationFn: (values: ForgotPasswordInput) =>
            apiPost('/auth/forgotPassword', values),
    })

export const useResetPassword = () =>
    useClearSessionMutation(
        ({ token, newPassword }: ResetPasswordInput & { token: string }) =>
            apiPost('/auth/resetPassword', { token, newPassword }),
    )

export const useLogout = () =>
    useClearSessionMutation(() => apiPost('/auth/logout', {}))

export const useDeleteAccount = () =>
    useClearSessionMutation(() => apiDelete('/auth/me'))

interface UpdateProfileVariables {
    values: EditProfileInput
    currentEmail: string
}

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

export const useUpdateProfile = () => useCurrentUserMutation(updateProfile)

export const useConfirmEmailChange = () =>
    useCurrentUserMutation(async (token: string) => {
        const { data } = await apiPost<ApiResponse<{ email: string }>>(
            '/auth/confirmEmail',
            { token },
        )
        return data.email
    })

export const useUpdatePassword = () =>
    useCurrentUserMutation(
        ({ currentPassword, newPassword }: UpdatePasswordInput) =>
            apiPatch('/auth/me/password', { currentPassword, newPassword }),
    )

export const useUpdateProfileImage = () =>
    useCurrentUserMutation(async (file: File) => {
        const imgSrc = await uploadImage(file)
        await apiPatch('/auth/me/profileImage', { imgSrc })
    })
