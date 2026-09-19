import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../lib/AuthContext.tsx'
import ProtectedRoute from './ProtectedRoute.tsx'

const AdminRoute = ({ children }: { children: ReactNode }) => {
    const { user } = useAuth()

    return (
        <ProtectedRoute>
            {user?.isAdmin ? children : <Navigate to="/" replace />}
        </ProtectedRoute>
    )
}

export default AdminRoute
