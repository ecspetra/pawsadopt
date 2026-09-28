import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type LoginInput, loginSchema } from '../lib/validation.ts'
import { useLogin } from '../lib/auth.ts'
import FormField, {
    FormError,
    inputClassName,
} from '../components/Elements/FormField.tsx'
import { setServerErrors } from '../lib/formErrors.ts'
import Loader from '../components/Elements/Loader.tsx'
import Button from '../components/Elements/Button.tsx'
import Title from '../components/Elements/Title.tsx'
import ButtonLink from '../components/Elements/ButtonLink.tsx'

const fields = Object.keys(loginSchema.shape)

const Login = () => {
    const { mutate, isPending } = useLogin()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

    return (
        <div className="mx-auto max-w-md px-4 py-16">
            <Title titleVariant="h1" classNames="mb-6 text-center">
                Log in
            </Title>
            <form
                onSubmit={handleSubmit((values) =>
                    mutate(values, {
                        onError: (error) =>
                            setServerErrors(error, setError, fields),
                    }),
                )}
                noValidate
                className="flex flex-col gap-4 mb-6"
            >
                <FormField label="Email" error={errors.email?.message}>
                    <input
                        type="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        className={inputClassName}
                        {...register('email')}
                    />
                </FormField>
                <FormField label="Password" error={errors.password?.message}>
                    <input
                        type="password"
                        autoComplete="current-password"
                        aria-invalid={!!errors.password}
                        className={inputClassName}
                        {...register('password')}
                    />
                </FormField>
                <Button type="submit" disabled={isPending} classNames="mt-4">
                    {isPending ? <Loader /> : 'Log in'}
                </Button>
                <FormError errors={errors} />
            </form>
            <p className="text-center">
                Don't have an account?{' '}
                <ButtonLink
                    to={'/signup'}
                    variant="text"
                    classNames="inline-flex text-secondary"
                >
                    Sign up
                </ButtonLink>
            </p>
        </div>
    )
}

export default Login
