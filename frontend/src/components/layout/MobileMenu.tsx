import { useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import type { AuthUser } from '../../lib/types.ts'
import { cn } from '../../lib/cn.ts'
import { useDismiss } from '../../hooks/useDismiss.ts'
import Button from '../ui/Button.tsx'
import MainNav from './MainNav.tsx'
import UserMenu from './UserMenu.tsx'

interface MobileMenuProps {
    user: AuthUser
    className?: string
}

const MobileMenu = ({ user, className }: MobileMenuProps) => {
    const { pathname } = useLocation()
    const [openPathname, setOpenPathname] = useState<string | null>(null)
    const isOpen = openPathname === pathname
    const rootRef = useRef<HTMLDivElement>(null)
    const panelId = useId()

    const close = () => setOpenPathname(null)

    useDismiss(rootRef, isOpen, close)

    return (
        <div ref={rootRef} className={className}>
            <Button
                variant="icon"
                onClick={() => (isOpen ? close() : setOpenPathname(pathname))}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                icon={isOpen ? faXmark : faBars}
                className="size-10"
            />
            <div
                id={panelId}
                className={cn(
                    'absolute inset-x-0 top-full z-20 flex flex-col gap-4 border-b border-neutral-200 bg-white px-4 pb-6 pt-2 shadow-lg',
                    !isOpen && 'hidden',
                )}
            >
                <MainNav isAdmin={user.isAdmin} variant="menu" />
                <div className="border-t border-neutral-200 pt-4">
                    <UserMenu user={user} variant="menu" />
                </div>
            </div>
        </div>
    )
}

export default MobileMenu
