import { Link } from 'react-router'
import Logo from '../../assets/Logo.tsx'

const SiteLogo = () => (
    <Link to="/" aria-label="PawsAdopt home" className="block w-32 sm:w-40">
        <Logo />
    </Link>
)

export default SiteLogo
