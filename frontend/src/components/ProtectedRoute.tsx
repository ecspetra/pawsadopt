import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../lib/AuthContext.tsx'

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { status } = useAuth()
    const location = useLocation()

    if (status === 'loading') {
        return (
            <p className="px-4 py-16 text-center text-sm text-neutral-500">
                Loading…
            </p>
        )
    }

    if (status === 'unauthenticated') {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    return <>{children}</>
}

export default ProtectedRoute
