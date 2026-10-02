import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type UpdatePasswordInput,
    updatePasswordSchema,
} from '../../lib/validation.ts'
import { apiPatch } from '../../lib/api.ts'
import { useModal } from '../../lib/modal.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import { useCurrentUser, useRefreshCurrentUser } from '../../lib/auth.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const fields = Object.keys(updatePasswordSchema.shape)

// confirmPassword is only checked on the client
const updatePassword = ({
    currentPassword,
    newPassword,
}: UpdatePasswordInput) =>
    apiPatch('/auth/me/password', { currentPassword, newPassword })

const ChangePasswordForm = () => {
    const { closeModal } = useModal()
    const { data: user } = useCurrentUser()
    const refreshCurrentUser = useRefreshCurrentUser()
    const hasPassword = user?.hasPassword ?? true
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<UpdatePasswordInput>({
        resolver: zodResolver(updatePasswordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        },
    })

    const { mutate, isPending } = useMutation({
        mutationFn: updatePassword,
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => {
            refreshCurrentUser()
            closeModal()
        },
    })

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
            noValidate
            className="flex flex-col gap-4"
        >
            {hasPassword && (
                <TextField
                    type="password"
                    label="Current password"
                    autoComplete="current-password"
                    error={errors.currentPassword?.message}
                    {...register('currentPassword')}
                />
            )}
            <TextField
                type="password"
                label="New password"
                autoComplete="new-password"
                error={errors.newPassword?.message}
                {...register('newPassword')}
            />
            <TextField
                type="password"
                label="Confirm new password"
                autoComplete="new-password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
            />
            <FormError errors={errors} />
            <FormActions onCancel={closeModal}>
                <Button type="submit" isLoading={isPending}>
                    {hasPassword ? 'Change password' : 'Set password'}
                </Button>
            </FormActions>
        </form>
    )
}

export default ChangePasswordForm
