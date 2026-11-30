import { useNavigate } from 'react-router'
import { forgotPasswordSchema } from '../../lib/validation.ts'
import { useForgotPassword } from '../../api/auth.ts'
import {
    ACTION_STATUS_PATH,
    actionStatusState,
} from '../../lib/actionStatus.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'

const ForgotPasswordForm = () => {
    const navigate = useNavigate()
    const { mutate, isPending } = useForgotPassword()
    const { field, handleSubmit, setServerError, formState } =
        useZodForm(forgotPasswordSchema)

    const onSubmit = handleSubmit((values) =>
        mutate(values, {
            onSuccess: () =>
                navigate(ACTION_STATUS_PATH, {
                    replace: true,
                    state: actionStatusState('resetLinkSent'),
                }),
            onError: setServerError,
        }),
    )

    return (
        <Form onSubmit={onSubmit}>
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                {...field('email')}
            />
            <Button type="submit" isLoading={isPending} className="mt-4">
                Send Reset Link
            </Button>
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default ForgotPasswordForm
