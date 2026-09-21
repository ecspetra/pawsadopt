import type { ReactNode } from 'react'
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react'
import { apiGet, apiPost } from './api.ts'
import type { AuthUser } from './types.ts'

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

interface AuthContextValue {
    user: AuthUser | null
    status: AuthStatus
    login: (email: string, password: string) => Promise<void>
    signup: (
        firstName: string,
        lastName: string,
        email: string,
        password: string,
    ) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [status, setStatus] = useState<AuthStatus>('loading')

    const refreshUser = useCallback(async () => {
        try {
            const res = await apiGet<{ data: { user: AuthUser } }>('/auth/me')
            setUser(res.data.user)
            setStatus('authenticated')
        } catch {
            setUser(null)
            setStatus('unauthenticated')
        }
    }, [])

    useEffect(() => {
        refreshUser()
    }, [refreshUser])

    const login = async (email: string, password: string) => {
        await apiPost('/auth/login', { email, password })
        await refreshUser()
    }

    const signup = async (
        firstName: string,
        lastName: string,
        email: string,
        password: string,
    ) => {
        await apiPost('/auth/signup', { firstName, lastName, email, password })
        await refreshUser()
    }

    const logout = async () => {
        await apiPost('/auth/logout', {})
        setUser(null)
        setStatus('unauthenticated')
    }

    return (
        <AuthContext.Provider value={{ user, status, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)

    if (!ctx) {
        throw new Error('useAuth must be used within an AuthProvider')
    }

    return ctx
}
