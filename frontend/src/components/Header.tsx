import { NavLink, useLocation, useNavigate } from 'react-router'
import { useCurrentUser, useLogout } from '../lib/auth.ts'
import PawsAdoptLogo from './Elements/PawsAdoptLogo.tsx'
import UserProfileIcon from './Elements/UserProfileIcon.tsx'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import Button from './Elements/Button.tsx'
import ButtonLink from './Elements/ButtonLink.tsx'

const navLinkClass = `flex justify-center items-center gap-2 text-sm font-medium duration-300`

const Header = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const { mutate: logout } = useLogout()
    const navigate = useNavigate()
    const location = useLocation()

    const isPlainHeader =
        location.pathname === '/login' || location.pathname === '/signup'

    const handleLogout = () => {
        logout(undefined, { onSuccess: () => navigate('/') })
    }

    return (
        <header
            className={`${!isPlainHeader && 'border-b border-neutral-200'} bg-white`}
        >
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 pl-4 pr-6 py-4">
                <NavLink
                    to="/"
                    className="justify-self-start text-lg font-semibold"
                >
                    <PawsAdoptLogo />
                </NavLink>
                <nav className="flex items-center gap-6">
                    {currentUser && (
                        <>
                            <NavLink to="/" className={navLinkClass}>
                                Home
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
                            {currentUser.isAdmin && (
                                <NavLink to="/admin" className={navLinkClass}>
                                    Admin
                                </NavLink>
                            )}
                        </>
                    )}
                </nav>
                <nav className="flex items-center justify-end gap-4">
                    {currentUser && (
                        <>
                            <ButtonLink to="/animals/new" variant="primary">
                                Add Animal
                            </ButtonLink>
                            <NavLink to="/profile" className={navLinkClass}>
                                <UserProfileIcon />
                            </NavLink>
                            <Button
                                variant="text"
                                size="small"
                                onClick={handleLogout}
                                className={navLinkClass}
                                icon={faArrowRightFromBracket}
                            >
                                Logout
                            </Button>
                        </>
                    )}
                    {!isPending && !currentUser && (
                        <ButtonLink to="/signup" className={navLinkClass}>
                            Signup
                        </ButtonLink>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Header
