import { useSearchParams } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelopeCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { useConfirmEmailChange, useCurrentUser } from '../api/auth.ts'
import StatusScreen from '../components/ui/StatusScreen.tsx'
import Title from '../components/ui/Title.tsx'
import Button from '../components/ui/Button.tsx'
import FormError from '../components/form/FormError.tsx'

/**
 * Target of the link emailed to a new address. Confirming takes a click, so
 * link scanners that open URLs can't apply the change on their own.
 */
const ConfirmEmail = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')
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
                visual={
                    <FontAwesomeIcon
                        icon={faEnvelopeCircleCheck}
                        className="mb-4 text-5xl"
                    />
                }
                title="Email updated"
                description={`Your account now uses ${email}. Use it the next time you log in.`}
                action={nextStep}
            />
        )
    }

    return (
        <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-6 text-center">
            <Title titleVariant="h1">Confirm your new email</Title>
            <p className="text-lg">
                Confirm to start using this address for your account.
            </p>
            <Button onClick={() => mutate(token)} isLoading={isPending}>
                Confirm email
            </Button>
            <FormError message={error?.message} />
        </div>
    )
}

export default ConfirmEmail
