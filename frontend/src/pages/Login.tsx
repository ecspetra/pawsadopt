import AuthCard from '../features/auth/AuthCard.tsx'
import LoginForm from '../features/auth/LoginForm.tsx'

const Login = () => (
    <AuthCard
        title="Log in"
        switchPrompt="Don't have an account?"
        switchLink={{ label: 'Sign up', to: '/signup' }}
    >
        <LoginForm />
    </AuthCard>
)

export default Login
