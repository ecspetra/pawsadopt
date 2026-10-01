import { NavLink } from 'react-router'

const navLinkClassName =
    'flex items-center justify-center gap-2 text-sm font-medium duration-300'

const MainNav = ({ isAdmin }: { isAdmin: boolean }) => (
    <nav aria-label="Main" className="flex items-center gap-6">
        <NavLink to="/animals" className={navLinkClassName}>
            Animals
        </NavLink>
        <NavLink to="/favorite-list" className={navLinkClassName}>
            Favorite List
        </NavLink>
        {isAdmin && (
            <NavLink to="/admin" className={navLinkClassName}>
                Admin
            </NavLink>
        )}
    </nav>
)

export default MainNav
