import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type ForgotPasswordInput,
    forgotPasswordSchema,
} from '../../lib/validation.ts'
import { useForgotPassword } from '../../api/auth.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import {
    ACTION_STATUS_PATH,
    actionStatusState,
} from '../../lib/actionStatus.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'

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
                navigate(ACTION_STATUS_PATH, {
                    replace: true,
                    state: actionStatusState('resetLinkSent'),
                }),
            onError: (error) =>
                setServerErrors(error, setError, forgotPasswordSchema),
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
            <Button type="submit" isLoading={isPending} className="mt-4">
                Send Reset Link
            </Button>
            <FormError errors={errors} />
        </form>
    )
}

export default ForgotPasswordForm
