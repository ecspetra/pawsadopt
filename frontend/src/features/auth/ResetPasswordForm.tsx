import { resetPasswordSchema } from '../../lib/validation.ts'
import { useResetPassword } from '../../api/auth.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'

const ResetPasswordForm = ({ token }: { token: string }) => {
    const { mutate, isPending, isSuccess } = useResetPassword()
    const { field, handleSubmit, setServerError, formState } =
        useZodForm(resetPasswordSchema)

    const onSubmit = handleSubmit((values) =>
        mutate({ ...values, token }, { onError: setServerError }),
    )

    if (isSuccess) {
        return (
            <div
                role="status"
                className="flex flex-col items-center gap-4 text-center"
            >
                <p>Your password has been updated.</p>
                <ButtonLink to="/login">Log in</ButtonLink>
            </div>
        )
    }

    return (
        <Form onSubmit={onSubmit}>
            <TextField
                type="password"
                label="New Password"
                autoComplete="new-password"
                {...field('newPassword')}
            />
            <TextField
                type="password"
                label="Confirm Password"
                autoComplete="new-password"
                {...field('confirmPassword')}
            />
            <Button type="submit" isLoading={isPending} className="mt-4">
                Submit
            </Button>
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default ResetPasswordForm
