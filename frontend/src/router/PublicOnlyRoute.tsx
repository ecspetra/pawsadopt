import { Navigate, Outlet, useLocation } from 'react-router'
import { useCurrentUser } from '../api/auth.ts'
import Loader from '../components/ui/Loader.tsx'
import { getRedirectTarget } from './redirectState.ts'

const PublicOnlyRoute = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const location = useLocation()

    if (isPending) return <Loader variant="block" />

    if (currentUser) {
        return (
            <Navigate
                to={getRedirectTarget(location.state) ?? '/animals'}
                replace
            />
        )
    }

    return <Outlet />
}

export default PublicOnlyRoute
