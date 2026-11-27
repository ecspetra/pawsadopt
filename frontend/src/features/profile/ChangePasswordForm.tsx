import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type UpdatePasswordInput,
    updatePasswordSchema,
} from '../../lib/validation.ts'
import { useModal } from '../../lib/modal.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import { useUpdatePassword } from '../../api/auth.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const ChangePasswordForm = ({ hasPassword }: { hasPassword: boolean }) => {
    const { closeModal } = useModal()
    const { mutate, isPending } = useUpdatePassword()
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

    const onSubmit = (values: UpdatePasswordInput) =>
        mutate(values, {
            onError: (error) =>
                setServerErrors(error, setError, updatePasswordSchema),
            onSuccess: closeModal,
        })

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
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
