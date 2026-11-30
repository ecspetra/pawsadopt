import { faEnvelopeCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { useConfirmEmailChange, useCurrentUser } from '../api/auth.ts'
import { useSearchParam } from '../router/useSearchParam.ts'
import StatusScreen from '../components/ui/StatusScreen.tsx'
import Button from '../components/ui/Button.tsx'
import FormError from '../components/form/FormError.tsx'

const ConfirmEmail = () => {
    const token = useSearchParam('token')
    const { data: currentUser } = useCurrentUser()
    const {
        mutate,
        isPending,
        isSuccess,
        data: email,
        error,
    } = useConfirmEmailChange()

    const nextStep = currentUser
        ? { label: 'Go to profile', to: '/profile' }
        : { label: 'Log in', to: '/login' }

    if (!token) {
        return (
            <StatusScreen
                role="alert"
                title="Invalid link"
                description="This confirmation link is incomplete. Request a new one by editing your profile."
                action={nextStep}
            />
        )
    }

    if (isSuccess) {
        return (
            <StatusScreen
                role="status"
                icon={faEnvelopeCircleCheck}
                title="Email updated"
                description={`Your account now uses ${email}. Use it the next time you log in.`}
                action={nextStep}
            />
        )
    }

    return (
        <StatusScreen
            title="Confirm your new email"
            description="Confirm to start using this address for your account."
        >
            <Button onClick={() => mutate(token)} isLoading={isPending}>
                Confirm email
            </Button>
            <FormError message={error?.message} />
        </StatusScreen>
    )
}

export default ConfirmEmail
