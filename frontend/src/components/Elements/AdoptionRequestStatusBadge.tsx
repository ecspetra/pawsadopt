import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faCircleCheck,
    faCircleXmark,
    faClock,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequestStatus } from '@cat-shelter/shared'

const statusConfig: Record<
    AdoptionRequestStatus,
    { classes: string; icon: IconDefinition }
> = {
    Pending: {
        classes: 'bg-warm-blush text-brown border-brown/20',
        icon: faClock,
    },
    Approved: {
        classes: 'bg-primary/10 text-primary border-primary/20',
        icon: faCircleCheck,
    },
    Rejected: {
        classes: 'bg-red/10 text-red border-red/20',
        icon: faCircleXmark,
    },
}

interface AdoptionRequestStatusBadgeProps {
    status: AdoptionRequestStatus
    className?: string
}

const AdoptionRequestStatusBadge = ({
    status,
    className = '',
}: AdoptionRequestStatusBadgeProps) => {
    const { classes, icon } = statusConfig[status]

    return (
        <span
            className={`flex w-fit shrink-0 items-center justify-start gap-1 rounded-full border px-3 py-0.5 text-sm font-medium ${classes} ${className}`.trim()}
        >
            <FontAwesomeIcon icon={icon} className="text-xs" />
            {status}
        </span>
    )
}

export default AdoptionRequestStatusBadge
