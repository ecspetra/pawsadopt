import {
    faCircleCheck,
    faCircleXmark,
    faClock,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequestStatus } from '../../lib/constants.ts'
import StatusBadge, {
    type StatusAppearance,
} from '../../components/ui/StatusBadge.tsx'

const appearance: Record<AdoptionRequestStatus, StatusAppearance> = {
    Pending: { tone: 'warning', icon: faClock },
    Approved: { tone: 'success', icon: faCircleCheck },
    Rejected: { tone: 'danger', icon: faCircleXmark },
}

const AdoptionRequestStatusBadge = ({
    status,
}: {
    status: AdoptionRequestStatus
}) => <StatusBadge status={status} appearance={appearance} />

export default AdoptionRequestStatusBadge
