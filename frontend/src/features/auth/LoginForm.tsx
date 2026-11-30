import { loginSchema } from '../../lib/validation.ts'
import { useLogin } from '../../api/auth.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'
import GoogleButton from './GoogleButton.tsx'

const LoginForm = () => {
    const { mutate, isPending } = useLogin()
    const { field, handleSubmit, setServerError, formState } =
        useZodForm(loginSchema)

    const onSubmit = handleSubmit((values) =>
        mutate(values, { onError: setServerError }),
    )

    return (
        <Form onSubmit={onSubmit}>
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                {...field('email')}
            />
            <TextField
                type="password"
                label="Password"
                autoComplete="current-password"
                {...field('password')}
            />
            <ButtonLink
                to="/forgot-password"
                variant="text"
                className="inline text-left text-secondary"
            >
                Forgot Password?
            </ButtonLink>
            <Button type="submit" isLoading={isPending} className="mt-4">
                Log in
            </Button>
            <GoogleButton />
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default LoginForm
