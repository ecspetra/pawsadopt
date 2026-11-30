import { NavLink } from 'react-router'
import { cn } from '../../lib/cn.ts'

export type NavVariant = 'bar' | 'menu'

const NAV_LINKS = [
    { to: '/animals', label: 'Animals' },
    { to: '/favorite-list', label: 'Favorite List' },
    { to: '/admin', label: 'Admin', isAdminOnly: true },
]

const navStyles: Record<NavVariant, string> = {
    bar: 'flex items-center gap-6',
    menu: 'flex flex-col',
}

const linkStyles: Record<NavVariant, string> = {
    bar: 'border-b-2 border-transparent py-1 aria-[current=page]:border-primary',
    menu: 'rounded-xl px-3 py-3 hover:bg-neutral-100 aria-[current=page]:bg-primary-light',
}

interface MainNavProps {
    isAdmin: boolean
    variant?: NavVariant
    className?: string
}

const MainNav = ({ isAdmin, variant = 'bar', className }: MainNavProps) => (
    <nav aria-label="Main" className={cn(navStyles[variant], className)}>
        {NAV_LINKS.filter(({ isAdminOnly }) => isAdmin || !isAdminOnly).map(
            ({ to, label }) => (
                <NavLink
                    key={to}
                    to={to}
                    className={cn(
                        'text-sm font-medium duration-300',
                        linkStyles[variant],
                    )}
                >
                    {label}
                </NavLink>
            ),
        )}
    </nav>
)

export default MainNav
