import { Navigate, Outlet } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'

// Nested inside ProtectedRoute, so the user is already loaded here
const AdminRoute = () => {
    const { data: currentUser } = useCurrentUser()

    return currentUser?.isAdmin ? <Outlet /> : <Navigate to="/" replace />
}

export default AdminRoute
