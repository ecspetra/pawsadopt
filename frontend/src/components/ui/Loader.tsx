import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { cn } from '../../lib/cn.ts'

type LoaderVariant = 'inline' | 'block'

const loaderVariantStyles: Record<LoaderVariant, string> = {
    inline: '',
    block: 'flex w-full h-full items-center flex-1 justify-center py-16 text-3xl',
}

interface LoaderProps {
    variant?: LoaderVariant
    className?: string
}

const Loader = ({ variant = 'inline', className }: LoaderProps) => (
    <span
        role="status"
        aria-label="Loading"
        className={cn(loaderVariantStyles[variant], className) || undefined}
    >
        <FontAwesomeIcon icon={faCircleNotch} spin />
    </span>
)

export default Loader
