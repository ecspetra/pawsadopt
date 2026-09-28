import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faCircleCheck,
    faCircleXmark,
    faClock,
    faHeart,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionStatus } from '../../lib/constants.ts'

const statusConfig: Record<
    AdoptionStatus,
    { classes: string; icon: IconDefinition }
> = {
    Available: {
        classes: 'bg-primary/10 text-secondary border-secondary/20',
        icon: faCircleCheck,
    },
    Pending: {
        classes: 'bg-warm-blush text-brown border-brown/20',
        icon: faClock,
    },
    Adopted: {
        classes: 'bg-blue/10 text-blue',
        icon: faHeart,
    },
    Rejected: {
        classes: 'bg-red/10 text-red border-red/20',
        icon: faCircleXmark,
    },
}

interface StatusBadgeProps {
    status: AdoptionStatus
    className?: string
}

const StatusBadge = ({ status, className = '' }: StatusBadgeProps) => {
    const { classes, icon } = statusConfig[status]

    return (
        <span
            className={`flex justify-start items-center border gap-1 w-fit rounded-full px-3 py-0.5 text-sm font-medium ${classes} ${className}`.trim()}
        >
            <FontAwesomeIcon icon={icon} className="text-xs" />
            {status}
        </span>
    )
}

export default StatusBadge
