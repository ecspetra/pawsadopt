import { signupSchema } from '../../lib/validation.ts'
import { useSignup } from '../../api/auth.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import Button from '../../components/ui/Button.tsx'
import GoogleButton from './GoogleButton.tsx'

const SignupForm = () => {
    const { mutate, isPending } = useSignup()
    const { field, handleSubmit, setServerError, formState } =
        useZodForm(signupSchema)

    const onSubmit = handleSubmit((values) =>
        mutate(values, { onError: setServerError }),
    )

    return (
        <Form onSubmit={onSubmit}>
            <TextField
                label="First name"
                autoComplete="given-name"
                {...field('firstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                {...field('lastName')}
            />
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                {...field('email')}
            />
            <TextField
                type="password"
                label="Password"
                autoComplete="new-password"
                {...field('password')}
            />
            <Button type="submit" isLoading={isPending} className="mt-4">
                Sign up
            </Button>
            <GoogleButton />
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default SignupForm
