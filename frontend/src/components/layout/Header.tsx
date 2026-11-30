import { useLocation } from 'react-router'
import { useCurrentUser } from '../../api/auth.ts'
import { cn } from '../../lib/cn.ts'
import { PATHS_WITHOUT_HEADER_BORDER } from '../../router/layoutPaths.ts'
import ButtonLink from '../ui/ButtonLink.tsx'
import SiteLogo from './SiteLogo.tsx'
import MainNav from './MainNav.tsx'
import UserMenu from './UserMenu.tsx'
import MobileMenu from './MobileMenu.tsx'

const Header = () => {
    const { data: currentUser, isPending } = useCurrentUser()
    const { pathname } = useLocation()
    const isSignupPage = pathname === '/signup'

    return (
        <header
            className={cn(
                'relative flex items-center justify-between gap-4 bg-white px-4 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:pr-6',
                !PATHS_WITHOUT_HEADER_BORDER.includes(pathname) &&
                    'border-b border-neutral-200',
            )}
        >
            <SiteLogo />
            {currentUser && (
                <>
                    <MainNav
                        isAdmin={currentUser.isAdmin}
                        className="hidden md:flex"
                    />
                    <UserMenu user={currentUser} className="hidden md:flex" />
                    <MobileMenu user={currentUser} className="md:hidden" />
                </>
            )}
            {!isPending && !currentUser && (
                <ButtonLink
                    to={isSignupPage ? '/login' : '/signup'}
                    className="md:col-start-3 md:justify-self-end"
                >
                    {isSignupPage ? 'Log in' : 'Sign up'}
                </ButtonLink>
            )}
        </header>
    )
}

export default Header
