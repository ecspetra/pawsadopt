import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type SignupInput, signupSchema } from '../../lib/validation.ts'
import { useSignup } from '../../lib/auth.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import GoogleButton from './GoogleButton.tsx'

const fields = Object.keys(signupSchema.shape)

const SignupForm = () => {
    const { mutate, isPending } = useSignup()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<SignupInput>({ resolver: zodResolver(signupSchema) })

    const onSubmit = (values: SignupInput) =>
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
                label="First name"
                autoComplete="given-name"
                error={errors.firstName?.message}
                {...register('firstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                error={errors.lastName?.message}
                {...register('lastName')}
            />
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
                autoComplete="new-password"
                error={errors.password?.message}
                {...register('password')}
            />
            <Button type="submit" isLoading={isPending} classNames="mt-4">
                Sign up
            </Button>
            <GoogleButton />
            <FormError errors={errors} />
        </form>
    )
}

export default SignupForm
