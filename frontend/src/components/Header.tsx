import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../lib/AuthContext.tsx'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`

function Header() {
    const { user, status, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
                <NavLink
                    to="/"
                    className="text-lg font-semibold text-neutral-900"
                >
                    Cat Shelter
                </NavLink>
                <nav className="flex items-center gap-6">
                    <NavLink to="/" end className={navLinkClass}>
                        Home
                    </NavLink>
                    {status === 'authenticated' && (
                        <>
                            <NavLink to="/animals/new" className={navLinkClass}>
                                Add Animal
                            </NavLink>
                            <NavLink to="/animals" className={navLinkClass}>
                                Animal
                            </NavLink>
                            <span className="text-sm text-neutral-500">{user?.name}</span>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="text-sm font-medium text-neutral-500 hover:text-neutral-700"
                            >
                                Logout
                            </button>
                        </>
                    )}
                    {status === 'unauthenticated' && (
                        <>
                            <NavLink to="/login" className={navLinkClass}>
                                Login
                            </NavLink>
                            <NavLink to="/signup" className={navLinkClass}>
                                Signup
                            </NavLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Header
