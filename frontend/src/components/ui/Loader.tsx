import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'

type LoaderVariant = 'inline' | 'block'

interface LoaderProps {
    variant?: LoaderVariant
    className?: string
}

const variantStyles: Record<LoaderVariant, string> = {
    inline: '',
    block: 'flex w-full h-full items-center flex-1 justify-center py-16 text-3xl',
}

const Loader = ({ variant = 'inline', className = '' }: LoaderProps) => (
    <span
        role="status"
        aria-label="Loading"
        className={`${variantStyles[variant]} ${className}`.trim()}
    >
        <FontAwesomeIcon icon={faCircleNotch} spin />
    </span>
)

export default Loader
