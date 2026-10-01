import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faCircleCheck,
    faCircleXmark,
    faClock,
    faHeart,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionStatus } from '../../lib/constants.ts'
import { cn } from '../../lib/cn.ts'
import Badge from '../../components/ui/Badge.tsx'

const statusStyles: Record<
    AdoptionStatus,
    { className: string; icon: IconDefinition }
> = {
    Available: {
        className: 'bg-primary/10 text-secondary border-secondary/20',
        icon: faCircleCheck,
    },
    Pending: {
        className: 'bg-warm-blush text-brown border-brown/20',
        icon: faClock,
    },
    Adopted: {
        className: 'bg-blue/10 text-blue border-blue/20',
        icon: faHeart,
    },
    Rejected: {
        className: 'bg-red/10 text-red border-red/20',
        icon: faCircleXmark,
    },
}

interface AnimalStatusBadgeProps {
    status: AdoptionStatus
    className?: string
}

const AnimalStatusBadge = ({ status, className }: AnimalStatusBadgeProps) => (
    <Badge
        icon={statusStyles[status].icon}
        className={cn(statusStyles[status].className, className)}
    >
        {status}
    </Badge>
)

export default AnimalStatusBadge
