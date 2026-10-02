import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faEnvelopeCircleCheck } from '@fortawesome/free-solid-svg-icons'
import {
    type ForgotPasswordInput,
    forgotPasswordSchema,
} from '../../lib/validation.ts'
import { useForgotPassword } from '../../lib/auth.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import type { ActionStatusState } from '../../lib/actionStatus.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'

const fields = Object.keys(forgotPasswordSchema.shape)

// Same text whether or not the email exists, so the page doesn't reveal registered accounts
const successState: ActionStatusState = {
    status: 'success',
    icon: faEnvelopeCircleCheck,
    title: 'Check your email',
    description:
        'If an account with this email exists, we’ve sent a link to reset your password. It expires in 30 minutes. If you don’t see it, check your spam folder.',
    action: { label: 'Back to login', to: '/login' },
}

const ForgotPasswordForm = () => {
    const navigate = useNavigate()
    const { mutate, isPending } = useForgotPassword()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<ForgotPasswordInput>({
        resolver: zodResolver(forgotPasswordSchema),
    })

    const onSubmit = (values: ForgotPasswordInput) =>
        mutate(values, {
            onSuccess: () =>
                navigate('/action-status', {
                    replace: true,
                    state: successState,
                }),
            onError: (error) => setServerErrors(error, setError, fields),
        })

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-4"
        >
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                error={errors.email?.message}
                {...register('email')}
            />
            <Button type="submit" isLoading={isPending} classNames="mt-4">
                Send Reset Link
            </Button>
            <FormError errors={errors} />
        </form>
    )
}

export default ForgotPasswordForm
