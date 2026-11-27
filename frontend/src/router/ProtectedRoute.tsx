import { Navigate, Outlet, useLocation } from 'react-router'
import { useCurrentUser } from '../api/auth.ts'
import Loader from '../components/ui/Loader.tsx'
import { createRedirectState } from './redirectState.ts'

const ProtectedRoute = () => {
    const { data: currentUser, isPending, isError } = useCurrentUser()
    const location = useLocation()

    if (isPending) return <Loader variant="block" />

    if (isError) {
        return (
            <p role="alert" className="py-16 text-center text-sm">
                Could not verify your session. Please try again later.
            </p>
        )
    }

    if (!currentUser) {
        return (
            <Navigate
                to="/login"
                state={createRedirectState(location)}
                replace
            />
        )
    }

    return <Outlet />
}

export default ProtectedRoute
