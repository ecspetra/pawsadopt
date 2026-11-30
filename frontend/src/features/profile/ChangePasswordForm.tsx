import { updatePasswordSchema } from '../../lib/validation.ts'
import { useModal } from '../../lib/modal.ts'
import { useUpdatePassword } from '../../api/auth.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const ChangePasswordForm = ({ hasPassword }: { hasPassword: boolean }) => {
    const { closeModal } = useModal()
    const { mutate, isPending } = useUpdatePassword()
    const { field, handleSubmit, setServerError, formState } = useZodForm(
        updatePasswordSchema,
        {
            defaultValues: {
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            },
        },
    )

    const onSubmit = handleSubmit((values) =>
        mutate(values, { onError: setServerError, onSuccess: closeModal }),
    )

    return (
        <Form onSubmit={onSubmit}>
            {hasPassword && (
                <TextField
                    type="password"
                    label="Current password"
                    autoComplete="current-password"
                    {...field('currentPassword')}
                />
            )}
            <TextField
                type="password"
                label="New password"
                autoComplete="new-password"
                {...field('newPassword')}
            />
            <TextField
                type="password"
                label="Confirm new password"
                autoComplete="new-password"
                {...field('confirmPassword')}
            />
            <FormError errors={formState.errors} />
            <FormActions onCancel={closeModal}>
                <Button type="submit" isLoading={isPending}>
                    {hasPassword ? 'Change password' : 'Set password'}
                </Button>
            </FormActions>
        </Form>
    )
}

export default ChangePasswordForm
