import { NavLink, useNavigate } from 'react-router'
import { useCurrentUser, useLogout } from '../lib/auth.ts'
import PawsAdoptLogo from './Elements/PawsAdoptLogo.tsx'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium ${isActive ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'}`

const Header = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const { mutate: logout } = useLogout()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout(undefined, { onSuccess: () => navigate('/') })
    }

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="flex items-center justify-between px-4 py-4">
                <NavLink
                    to="/"
                    className="text-lg font-semibold text-neutral-900"
                >
                    <PawsAdoptLogo />
                </NavLink>
                <nav className="flex items-center gap-6">
                    {currentUser && (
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
                                {currentUser.firstName}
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
                    {!isPending && !currentUser && (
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
