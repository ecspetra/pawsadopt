import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type UpdatePasswordInput,
    updatePasswordSchema,
} from '../lib/validation.ts'
import { useModal } from '../lib/modal.ts'
import { setServerErrors } from '../lib/formErrors.ts'
import Button from './Elements/Button.tsx'
import FormField, { FormError, inputClassName } from './Elements/FormField.tsx'
import Loader from './Elements/Loader.tsx'
import { apiPatch } from '../lib/api.ts'

const fields = Object.keys(updatePasswordSchema.shape)

const ChangePasswordForm = () => {
    const { closeModal } = useModal()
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
        mutationFn: async ({
            currentPassword,
            newPassword,
        }: UpdatePasswordInput) => {
            await apiPatch('/auth/me/password', {
                currentPassword,
                newPassword,
            })
        },
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: closeModal,
    })

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
            noValidate
            className="flex flex-col gap-4"
        >
            <FormField
                label="Current password"
                error={errors.currentPassword?.message}
            >
                <input
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={!!errors.currentPassword}
                    className={inputClassName}
                    {...register('currentPassword')}
                />
            </FormField>
            <FormField label="New password" error={errors.newPassword?.message}>
                <input
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={!!errors.newPassword}
                    className={inputClassName}
                    {...register('newPassword')}
                />
            </FormField>
            <FormField
                label="Confirm new password"
                error={errors.confirmPassword?.message}
            >
                <input
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirmPassword}
                    className={inputClassName}
                    {...register('confirmPassword')}
                />
            </FormField>
            <FormError errors={errors} />
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={closeModal}>
                    Cancel
                </Button>
                <Button type="submit" isDisabled={isPending}>
                    {isPending ? <Loader /> : 'Change password'}
                </Button>
            </div>
        </form>
    )
}

export default ChangePasswordForm
