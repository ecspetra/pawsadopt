import { useLocation } from 'react-router'
import { useCurrentUser } from '../../lib/auth.ts'
import { cn } from '../../lib/cn.ts'
import ButtonLink from '../ui/ButtonLink.tsx'
import SiteLogo from './SiteLogo.tsx'
import MainNav from './MainNav.tsx'
import UserMenu from './UserMenu.tsx'
import { PATHS_WITHOUT_HEADER_BORDER } from '../../router/layoutPaths.ts'

const Header = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const { pathname } = useLocation()

    return (
        <header
            className={cn(
                'grid grid-cols-[1fr_auto_1fr] items-center gap-4 bg-white py-4 pl-4 pr-6',
                !PATHS_WITHOUT_HEADER_BORDER.includes(pathname) &&
                    'border-b border-neutral-200',
            )}
        >
            <SiteLogo />
            {currentUser && (
                <>
                    <MainNav isAdmin={currentUser.isAdmin} />
                    <UserMenu user={currentUser} />
                </>
            )}
            {!isPending && !currentUser && (
                <ButtonLink
                    to="/signup"
                    classNames="col-start-3 justify-self-end"
                >
                    Signup
                </ButtonLink>
            )}
        </header>
    )
}

export default Header
