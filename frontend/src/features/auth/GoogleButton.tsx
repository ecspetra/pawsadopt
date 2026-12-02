import { useState } from 'react'
import { useGoogleLogin as useGoogleOAuth } from '@react-oauth/google'
import { useGoogleLogin } from '../../api/auth.ts'
import Button from '../../components/ui/Button.tsx'
import FormError from '../../components/form/FormError.tsx'
import GoogleIcon from '../../assets/GoogleIcon.tsx'

const GOOGLE_ERROR = 'Google sign-in failed. Please try again.'

const GoogleButton = () => {
    const { mutate, isPending, error } = useGoogleLogin()
    const [hasOAuthError, setHasOAuthError] = useState(false)
    const openGooglePopup = useGoogleOAuth({
        flow: 'auth-code',
        onSuccess: ({ code }) => {
            setHasOAuthError(false)
            mutate(code)
        },
        onError: () => setHasOAuthError(true),
        onNonOAuthError: ({ type }) =>
            setHasOAuthError(type !== 'popup_closed'),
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
            <FormError
                message={error || hasOAuthError ? GOOGLE_ERROR : undefined}
            />
        </>
    )
}

export default GoogleButton
