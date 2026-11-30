import { Navigate, Outlet } from 'react-router'
import { useCurrentUser } from '../api/auth.ts'

const AdminRoute = () => {
    const { data: currentUser } = useCurrentUser()

    return currentUser?.isAdmin ? <Outlet /> : <Navigate to="/" replace />
}

export default AdminRoute
