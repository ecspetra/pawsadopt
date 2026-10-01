import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type ResetPasswordInput,
    resetPasswordSchema,
} from '../../lib/validation.ts'
import { useResetPassword } from '../../lib/auth.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'

const fields = Object.keys(resetPasswordSchema.shape)

// Redirect after login is handled by PublicOnlyRoute once the user is loaded
const ResetPasswordForm = ({ token }: { token: string }) => {
    const { mutate, isPending, isSuccess } = useResetPassword()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<ResetPasswordInput>({
        resolver: zodResolver(resetPasswordSchema),
    })

    const onSubmit = (values: ResetPasswordInput) =>
        mutate(
            { ...values, token },
            {
                onError: (error) => setServerErrors(error, setError, fields),
            },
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
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-4"
        >
            <TextField
                type="password"
                label="New Password"
                autoComplete="new-password"
                error={errors.newPassword?.message}
                {...register('newPassword')}
            />
            <TextField
                type="password"
                label="Confirm Password"
                autoComplete="new-password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
            />
            <Button type="submit" isLoading={isPending} classNames="mt-4">
                Submit
            </Button>
            <FormError errors={errors} />
        </form>
    )
}

export default ResetPasswordForm
