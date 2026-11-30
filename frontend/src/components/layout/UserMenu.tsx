import { NavLink, useNavigate } from 'react-router'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { useLogout } from '../../api/auth.ts'
import { cn } from '../../lib/cn.ts'
import type { AuthUser } from '../../lib/types.ts'
import Avatar from '../ui/Avatar.tsx'
import Button from '../ui/Button.tsx'
import ButtonLink from '../ui/ButtonLink.tsx'
import type { NavVariant } from './MainNav.tsx'

const menuStyles: Record<NavVariant, string> = {
    bar: 'flex items-center justify-end gap-4',
    menu: 'flex flex-col items-stretch gap-3',
}

interface UserMenuProps {
    user: AuthUser
    variant?: NavVariant
    className?: string
}

const UserMenu = ({ user, variant = 'bar', className }: UserMenuProps) => {
    const { mutate: logout } = useLogout()
    const navigate = useNavigate()
    const isMenu = variant === 'menu'

    const handleLogout = () =>
        logout(undefined, { onSuccess: () => navigate('/') })

    return (
        <nav
            aria-label="Account"
            className={cn(menuStyles[variant], className)}
        >
            {user.isAdmin && (
                <ButtonLink to="/animals/new">Add Animal</ButtonLink>
            )}
            <NavLink
                to="/profile"
                aria-label={isMenu ? undefined : 'Profile'}
                className={cn(
                    isMenu &&
                        'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium hover:bg-neutral-100 aria-[current=page]:bg-primary-light',
                )}
            >
                <Avatar
                    firstName={user.firstName}
                    lastName={user.lastName}
                    imgSrc={user.imgSrc}
                />
                {isMenu && 'Profile'}
            </NavLink>
            <Button
                variant="text"
                size="small"
                onClick={handleLogout}
                icon={faArrowRightFromBracket}
                className={cn(isMenu && 'justify-start px-3 py-2')}
            >
                Logout
            </Button>
        </nav>
    )
}

export default UserMenu
