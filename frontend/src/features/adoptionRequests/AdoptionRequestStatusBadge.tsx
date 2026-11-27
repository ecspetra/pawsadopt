import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faCircleCheck,
    faCircleXmark,
    faClock,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequestStatus } from '../../lib/constants.ts'
import Badge from '../../components/ui/Badge.tsx'

const statusStyles: Record<
    AdoptionRequestStatus,
    { className: string; icon: IconDefinition }
> = {
    Pending: {
        className: 'bg-warm-blush text-brown border-brown/20',
        icon: faClock,
    },
    Approved: {
        className: 'bg-primary/10 text-blue border-blue/20',
        icon: faCircleCheck,
    },
    Rejected: {
        className: 'bg-red/10 text-red border-red/20',
        icon: faCircleXmark,
    },
}

const AdoptionRequestStatusBadge = ({
    status,
}: {
    status: AdoptionRequestStatus
}) => (
    <Badge
        icon={statusStyles[status].icon}
        className={statusStyles[status].className}
    >
        {status}
    </Badge>
)

export default AdoptionRequestStatusBadge
