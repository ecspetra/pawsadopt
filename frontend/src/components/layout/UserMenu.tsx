import { NavLink, useNavigate } from 'react-router'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { useLogout } from '../../api/auth.ts'
import type { AuthUser } from '../../lib/types.ts'
import Avatar from '../ui/Avatar.tsx'
import Button from '../ui/Button.tsx'
import ButtonLink from '../ui/ButtonLink.tsx'

const UserMenu = ({ user }: { user: AuthUser }) => {
    const { mutate: logout } = useLogout()
    const navigate = useNavigate()

    const handleLogout = () =>
        logout(undefined, { onSuccess: () => navigate('/') })

    return (
        <nav
            aria-label="Account"
            className="flex items-center justify-end gap-4"
        >
            {user.isAdmin && (
                <ButtonLink to="/animals/new">Add Animal</ButtonLink>
            )}
            <NavLink to="/profile" aria-label="Profile">
                <Avatar
                    firstName={user.firstName}
                    lastName={user.lastName}
                    imgSrc={user.imgSrc}
                />
            </NavLink>
            <Button
                variant="text"
                size="small"
                onClick={handleLogout}
                icon={faArrowRightFromBracket}
            >
                Logout
            </Button>
        </nav>
    )
}

export default UserMenu
