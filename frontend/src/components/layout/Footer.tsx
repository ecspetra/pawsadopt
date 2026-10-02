import { useLocation } from 'react-router'
import SiteLogo from './SiteLogo.tsx'

const HIDDEN_ON_PATHS = [
    '/login',
    '/signup',
    '/forgot-password',
    '/reset-password',
    '/action-status',
]

const Footer = () => {
    const { pathname } = useLocation()

    if (HIDDEN_ON_PATHS.includes(pathname)) {
        return null
    }

    return (
        <footer className="flex flex-wrap items-end justify-between gap-6 border-t border-neutral-200 bg-white px-page py-8 text-sm text-neutral-500">
            <p className="flex max-w-xs flex-col gap-4 text-base">
                <SiteLogo />
                Dedicated to finding loving forever homes for our shelter
                animals. Together, we make a difference, one adoption at a time.
            </p>
            <p>Developed by Yuliia Tkachenko</p>
        </footer>
    )
}

export default Footer
