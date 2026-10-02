import { useGoogleLogin as useGoogleOAuth } from '@react-oauth/google'
import { useGoogleLogin } from '../../lib/auth.ts'
import Button from '../../components/ui/Button.tsx'
import GoogleIcon from '../../assets/GoogleIcon.tsx'

const GoogleButton = () => {
    const { mutate, isPending } = useGoogleLogin()
    const openGooglePopup = useGoogleOAuth({
        flow: 'auth-code',
        onSuccess: ({ code }) => mutate(code),
    })

    return (
        <Button
            variant="secondary"
            isLoading={isPending}
            onClick={() => openGooglePopup()}
        >
            <GoogleIcon />
            Continue with Google
        </Button>
    )
}

export default GoogleButton
