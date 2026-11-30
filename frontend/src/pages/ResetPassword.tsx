import { useSearchParam } from '../router/useSearchParam.ts'
import ErrorMessage from '../components/ui/ErrorMessage.tsx'
import AuthCard from '../features/auth/AuthCard.tsx'
import ResetPasswordForm from '../features/auth/ResetPasswordForm.tsx'

const ResetPassword = () => {
    const token = useSearchParam('token')

    return (
        <AuthCard
            title="Reset Password"
            switchPrompt="Return to"
            switchLink={{ label: 'Login', to: '/login' }}
        >
            {token ? (
                <ResetPasswordForm token={token} />
            ) : (
                <ErrorMessage className="text-center">
                    This reset link is invalid. Please request a new one.
                </ErrorMessage>
            )}
        </AuthCard>
    )
}

export default ResetPassword
