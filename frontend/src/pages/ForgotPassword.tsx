import AuthCard from '../features/auth/AuthCard.tsx'
import ForgotPasswordForm from '../features/auth/ForgotPasswordForm.tsx'

const ForgotPassword = () => (
    <AuthCard
        title="Forgot Password"
        switchPrompt="Return to"
        switchLink={{ label: 'Login', to: '/login' }}
    >
        <ForgotPasswordForm />
    </AuthCard>
)

export default ForgotPassword
