import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import Badge, { type BadgeTone } from './Badge.tsx'

export interface StatusAppearance {
    tone: BadgeTone
    icon: IconDefinition
}

interface StatusBadgeProps<T extends string> {
    status: T
    appearance: Record<T, StatusAppearance>
    className?: string
}

const StatusBadge = <T extends string>({
    status,
    appearance,
    className,
}: StatusBadgeProps<T>) => (
    <Badge
        tone={appearance[status].tone}
        icon={appearance[status].icon}
        className={className}
    >
        {status}
    </Badge>
)

export default StatusBadge
