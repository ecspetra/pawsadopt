import { Navigate, Outlet } from 'react-router'
import { useCurrentUser } from '../api/auth.ts'

/** Must be nested in ProtectedRoute, which resolves the session first */
const AdminRoute = () => {
    const { data: currentUser } = useCurrentUser()

    return currentUser?.isAdmin ? <Outlet /> : <Navigate to="/" replace />
}

export default AdminRoute
