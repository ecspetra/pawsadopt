import type { AdoptionRequestStatus } from '../../lib/constants.ts'
import Badge from '../../components/ui/Badge.tsx'
import { adoptionRequestStatusStyles } from './adoptionRequestStatusStyles.ts'

const AdoptionRequestStatusBadge = ({
    status,
}: {
    status: AdoptionRequestStatus
}) => (
    <Badge
        icon={adoptionRequestStatusStyles[status].icon}
        className={adoptionRequestStatusStyles[status].className}
    >
        {status}
    </Badge>
)

export default AdoptionRequestStatusBadge
