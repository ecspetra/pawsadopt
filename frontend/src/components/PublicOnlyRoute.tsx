import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useCurrentUser } from '../lib/auth.ts'
import Loader from './Elements/Loader.tsx'

const PublicOnlyRoute = ({ children }: { children: ReactNode }) => {
    const { data: currentUser, isPending } = useCurrentUser()
    const location = useLocation()

    if (isPending) {
        return <Loader variant="block" />
    }

    if (currentUser) {
        const from = (location.state as { from?: { pathname: string } })?.from
            ?.pathname
        return <Navigate to={from || '/animals'} replace />
    }

    return <>{children}</>
}

export default PublicOnlyRoute
