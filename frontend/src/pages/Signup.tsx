import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type SignupInput } from '@cat-shelter/shared'
import { useSignup } from '../lib/auth.ts'
import FormField, { inputClassName } from '../components/Elements/FormField.tsx'

const Signup = () => {
    const { mutate, isPending, error } = useSignup()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignupInput>({ resolver: zodResolver(signupSchema) })

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
                Sign up
            </h1>
            <form
                onSubmit={handleSubmit((values) => mutate(values))}
                noValidate
                className="flex flex-col gap-4"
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
                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                >
                    {isPending ? 'Signing up…' : 'Sign up'}
                </button>
                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error.message}
                    </p>
                )}
            </form>
        </div>
    )
}

export default Signup
