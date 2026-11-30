import {
    faCircleCheck,
    faCircleXmark,
    faClock,
    faHeart,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionStatus } from '../../lib/constants.ts'
import StatusBadge, {
    type StatusAppearance,
} from '../../components/ui/StatusBadge.tsx'

const appearance: Record<AdoptionStatus, StatusAppearance> = {
    Available: { tone: 'positive', icon: faCircleCheck },
    Pending: { tone: 'warning', icon: faClock },
    Adopted: { tone: 'info', icon: faHeart },
    Rejected: { tone: 'danger', icon: faCircleXmark },
}

interface AnimalStatusBadgeProps {
    status: AdoptionStatus
    className?: string
}

const AnimalStatusBadge = ({ status, className }: AnimalStatusBadgeProps) => (
    <StatusBadge
        status={status}
        appearance={appearance}
        className={className}
    />
)

export default AnimalStatusBadge
