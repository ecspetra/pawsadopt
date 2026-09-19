import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../lib/AuthContext.tsx'
import PawShelterLogo from './Elements/PawShelterLogo.tsx'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`

const Header = () => {
    const { user, status, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
                <NavLink
                    to="/"
                    className="text-lg font-semibold text-neutral-900"
                >
                    <PawShelterLogo />
                </NavLink>
                <nav className="flex items-center gap-6">
                    {status === 'authenticated' && (
                        <>
                            <NavLink to="/animals/new" className={navLinkClass}>
                                Add Animal
                            </NavLink>
                            <NavLink to="/animals" className={navLinkClass}>
                                Animals
                            </NavLink>
                            <NavLink
                                to="/favorite-list"
                                className={navLinkClass}
                            >
                                Favorite List
                            </NavLink>
                            <NavLink to="/admin" className={navLinkClass}>
                                Admin
                            </NavLink>
                            <NavLink to="/profile" className={navLinkClass}>
                                {user?.name}
                            </NavLink>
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
