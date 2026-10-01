import AuthCard from '../features/auth/AuthCard.tsx'
import SignupForm from '../features/auth/SignupForm.tsx'

const Signup = () => (
    <AuthCard
        title="Sign up"
        switchPrompt="Already have an account?"
        switchLink={{ label: 'Login', to: '/login' }}
    >
        <SignupForm />
    </AuthCard>
)

export default Signup
