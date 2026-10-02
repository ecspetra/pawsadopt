import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
    EditProfileInput,
    ForgotPasswordInput,
    LoginInput,
    ResetPasswordInput,
    SignupInput,
    UpdatePasswordInput,
} from './validation.ts'
import { apiDelete, apiPatch, apiPost } from './api.ts'
import { uploadImage } from './uploadImage.ts'
import { currentUserQueryOptions } from './queries/authQueries.ts'

export const useCurrentUser = () => useQuery(currentUserQueryOptions)

export const useRefreshCurrentUser = () => {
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

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: (values: ForgotPasswordInput) =>
            apiPost('/auth/forgotPassword', values),
    })
}

export const useResetPassword = () => {
    return useMutation({
        mutationFn: (values: ResetPasswordInput & { token: string }) =>
            apiPost('/auth/resetPassword', values),
    })
}

export const useLogout = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => apiPost('/auth/logout', {}),
        onSuccess: () => {
            queryClient.removeQueries({
                predicate: (query) => query.queryKey[0] !== 'auth',
            })
            queryClient.setQueryData(currentUserQueryOptions.queryKey, null)
        },
    })
}

export const useDeleteAccount = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => apiDelete('/auth/me'),
        onSuccess: () => {
            queryClient.removeQueries({
                predicate: (query) => query.queryKey[0] !== 'auth',
            })
            queryClient.setQueryData(currentUserQueryOptions.queryKey, null)
        },
    })
}

export const useUpdateProfile = () => {
    const refreshCurrentUser = useRefreshCurrentUser()

    return useMutation({
        mutationFn: (values: EditProfileInput) => apiPatch('/auth/me', values),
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
