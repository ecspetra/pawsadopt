import type { AdoptionStatus } from '../../lib/constants.ts'
import { cn } from '../../lib/cn.ts'
import Badge from '../../components/ui/Badge.tsx'
import { animalStatusStyles } from './animalStatusStyles.ts'

interface AnimalStatusBadgeProps {
    status: AdoptionStatus
    className?: string
}

const AnimalStatusBadge = ({ status, className }: AnimalStatusBadgeProps) => (
    <Badge
        icon={animalStatusStyles[status].icon}
        className={cn(animalStatusStyles[status].className, className)}
    >
        {status}
    </Badge>
)

export default AnimalStatusBadge
