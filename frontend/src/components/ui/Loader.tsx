import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { type LoaderVariant, loaderVariantStyles } from './loaderStyles.ts'

interface LoaderProps {
    variant?: LoaderVariant
    className?: string
}

const Loader = ({ variant = 'inline', className = '' }: LoaderProps) => (
    <span
        role="status"
        aria-label="Loading"
        className={`${loaderVariantStyles[variant]} ${className}`.trim()}
    >
        <FontAwesomeIcon icon={faCircleNotch} spin />
    </span>
)

export default Loader
