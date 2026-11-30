import { useLocation } from 'react-router'
import SiteLogo from './SiteLogo.tsx'
import { PATHS_WITHOUT_FOOTER } from '../../router/layoutPaths.ts'

const Footer = () => {
    const { pathname } = useLocation()

    if (PATHS_WITHOUT_FOOTER.includes(pathname)) {
        return null
    }

    return (
        <footer className="flex flex-wrap items-end justify-between gap-6 border-t border-neutral-200 bg-white px-page py-8 text-sm text-neutral-500">
            <p className="flex max-w-xs flex-col gap-4 text-sm sm:text-base">
                <SiteLogo />
                Dedicated to finding loving forever homes for our shelter
                animals. Together, we make a difference, one adoption at a time.
            </p>
            <p>Developed by Yuliia Tkachenko</p>
        </footer>
    )
}

export default Footer
