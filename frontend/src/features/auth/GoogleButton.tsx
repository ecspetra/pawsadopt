import { useGoogleLogin as useGoogleOAuth } from '@react-oauth/google'
import { useGoogleLogin } from '../../api/auth.ts'
import Button from '../../components/ui/Button.tsx'
import FormError from '../../components/form/FormError.tsx'
import GoogleIcon from '../../assets/GoogleIcon.tsx'

const GOOGLE_ERROR = 'Google sign-in failed. Please try again.'

const GoogleButton = () => {
    const { mutate, isPending, error } = useGoogleLogin()
    const openGooglePopup = useGoogleOAuth({
        flow: 'auth-code',
        onSuccess: ({ code }) => mutate(code),
    })

    return (
        <>
            <Button
                variant="secondary"
                isLoading={isPending}
                onClick={() => openGooglePopup()}
            >
                <GoogleIcon />
                Continue with Google
            </Button>
            <FormError message={error ? GOOGLE_ERROR : undefined} />
        </>
    )
}

export default GoogleButton
