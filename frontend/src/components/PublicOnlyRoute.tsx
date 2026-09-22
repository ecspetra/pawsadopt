import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'

const PublicOnlyRoute = ({ children }: { children: ReactNode }) => {
    const { data: currentUser, isPending } = useCurrentUser()
    const location = useLocation()

    if (isPending) {
        return (
            <p className="px-4 py-16 text-center text-sm text-neutral-500">
                Loading…
            </p>
        )
    }

    if (currentUser) {
        const from = (location.state as { from?: { pathname: string } })?.from
            ?.pathname
        return <Navigate to={from || '/animals'} replace />
    }

    return <>{children}</>
}

export default PublicOnlyRoute
