import AuthCard from '../features/auth/AuthCard.tsx'
import ResetPasswordForm from '../features/auth/ResetPasswordForm.tsx'
import { useSearchParams } from 'react-router'

const ResetPassword = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')

    return (
        <AuthCard
            title="Reset Password"
            switchPrompt="Return to"
            switchLink={{ label: 'Login', to: '/login' }}
        >
            {token ? (
                <ResetPasswordForm token={token} />
            ) : (
                <p role="alert" className="text-center text-sm">
                    This reset link is invalid. Please request a new one.
                </p>
            )}
        </AuthCard>
    )
}

export default ResetPassword
