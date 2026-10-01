import { Navigate, Outlet, useLocation } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'
import Loader from '../components/ui/Loader.tsx'

interface LocationState {
    from?: { pathname: string }
}

// Layout route for login/signup: a logged-in user goes back where they came from
const PublicOnlyRoute = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const location = useLocation()

    if (isPending) return <Loader variant="block" />

    if (currentUser) {
        const from = (location.state as LocationState | null)?.from?.pathname
        return <Navigate to={from || '/animals'} replace />
    }

    return <Outlet />
}

export default PublicOnlyRoute
