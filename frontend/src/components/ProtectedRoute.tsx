import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'
import Loader from './Elements/Loader.tsx'

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { data: currentUser, isPending, isError } = useCurrentUser()
    const location = useLocation()

    if (isPending) {
        return <Loader variant="block" />
    }

    if (isError) {
        return (
            <p role="alert" className="px-4 py-16 text-center text-sm">
                Could not verify your session. Please try again later.
            </p>
        )
    }

    if (!currentUser) {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    return <>{children}</>
}

export default ProtectedRoute
