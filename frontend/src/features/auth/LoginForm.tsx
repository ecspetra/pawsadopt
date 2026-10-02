import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type LoginInput, loginSchema } from '../../lib/validation.ts'
import { useLogin } from '../../lib/auth.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'
import GoogleButton from './GoogleButton.tsx'

const fields = Object.keys(loginSchema.shape)

// Redirect after login is handled by PublicOnlyRoute once the user is loaded
const LoginForm = () => {
    const { mutate, isPending } = useLogin()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

    const onSubmit = (values: LoginInput) =>
        mutate(values, {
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
            <TextField
                type="password"
                label="Password"
                autoComplete="current-password"
                error={errors.password?.message}
                {...register('password')}
            />
            <ButtonLink
                to="/forgot-password"
                variant="text"
                classNames="inline text-left text-secondary"
            >
                Forgot Password?
            </ButtonLink>
            <Button type="submit" isLoading={isPending} classNames="mt-4">
                Log in
            </Button>
            <GoogleButton />
            <FormError errors={errors} />
        </form>
    )
}

export default LoginForm
