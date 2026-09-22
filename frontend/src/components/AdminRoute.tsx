import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'
import ProtectedRoute from './ProtectedRoute.tsx'

const AdminRoute = ({ children }: { children: ReactNode }) => {
    const { data: currentUser } = useCurrentUser()

    return (
        <ProtectedRoute>
            {currentUser?.isAdmin ? children : <Navigate to="/" replace />}
        </ProtectedRoute>
    )
}

export default AdminRoute
