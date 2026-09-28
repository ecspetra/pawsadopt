import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type SignupInput, signupSchema } from '../lib/validation.ts'
import { useSignup } from '../lib/auth.ts'
import FormField, {
    FormError,
    inputClassName,
} from '../components/Elements/FormField.tsx'
import { setServerErrors } from '../lib/formErrors.ts'
import Loader from '../components/Elements/Loader.tsx'
import ButtonLink from '../components/Elements/ButtonLink.tsx'
import Button from '../components/Elements/Button.tsx'
import Title from '../components/Elements/Title.tsx'

const fields = Object.keys(signupSchema.shape)

const Signup = () => {
    const { mutate, isPending } = useSignup()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<SignupInput>({ resolver: zodResolver(signupSchema) })

    return (
        <div className="mx-auto max-w-md px-4 py-16">
            <Title titleVariant="h1" classNames="mb-6 text-center">
                Sign up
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
                <FormField label="First name" error={errors.firstName?.message}>
                    <input
                        type="text"
                        autoComplete="given-name"
                        aria-invalid={!!errors.firstName}
                        className={inputClassName}
                        {...register('firstName')}
                    />
                </FormField>
                <FormField label="Last name" error={errors.lastName?.message}>
                    <input
                        type="text"
                        autoComplete="family-name"
                        aria-invalid={!!errors.lastName}
                        className={inputClassName}
                        {...register('lastName')}
                    />
                </FormField>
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
                        autoComplete="new-password"
                        aria-invalid={!!errors.password}
                        className={inputClassName}
                        {...register('password')}
                    />
                </FormField>
                <Button type="submit" disabled={isPending} classNames="mt-4">
                    {isPending ? <Loader /> : 'Sign up'}
                </Button>
                <FormError errors={errors} />
            </form>
            <p className="text-center">
                Already have an account?{' '}
                <ButtonLink
                    to={'/login'}
                    variant="text"
                    classNames="inline-flex text-secondary"
                >
                    Login
                </ButtonLink>
            </p>
        </div>
    )
}

export default Signup
