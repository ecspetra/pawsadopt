import { NavLink, useNavigate } from 'react-router'
import { useCurrentUser, useLogout } from '../lib/auth.ts'
import PawsAdoptLogo from './Elements/PawsAdoptLogo.tsx'
import UserProfileIcon from './Elements/UserProfileIcon.tsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import Button from './Elements/Button.tsx'
import ButtonLink from './Elements/ButtonLink.tsx'
import { faUser } from '@fortawesome/free-regular-svg-icons'

const navLinkClass = `flex justify-center items-center gap-2 text-sm font-medium  duration-300`

const Header = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const { mutate: logout } = useLogout()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout(undefined, { onSuccess: () => navigate('/') })
    }

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-4">
                <NavLink
                    to="/"
                    className="justify-self-start text-lg font-semibold"
                >
                    <PawsAdoptLogo />
                </NavLink>
                <nav className="flex items-center gap-6">
                    {currentUser && (
                        <>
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
                                <FontAwesomeIcon
                                    icon={faUser}
                                    stroke="currentColor"
                                    strokeWidth={10}
                                />
                                Admin
                            </NavLink>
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
                                onClick={handleLogout}
                                className={navLinkClass}
                            >
                                <FontAwesomeIcon
                                    icon={faArrowRightFromBracket}
                                />
                                Logout
                            </Button>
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
