import { NavLink } from 'react-router'
import PawsAdoptLogo from './Elements/PawsAdoptLogo.tsx'
import Container from './Container.tsx'

const Footer = () => (
    <footer className="mt-12 border-t border-neutral-200 bg-white py-8">
        <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="flex flex-col gap-2 text-sm text-neutral-500">
                    <NavLink to="/" className="mb-2">
                        <PawsAdoptLogo />
                    </NavLink>
                    <span className="max-w-xs text-base">
                        Dedicated to finding loving forever homes for our
                        shelter animals. Together, we make a difference, one
                        adoption at a time.
                    </span>
                </div>
                <p className="text-sm text-neutral-500">
                    Designed and developed by Yuliia Tkachenko
                </p>
            </div>
        </Container>
    </footer>
)

export default Footer
