import type { AdoptionStatus } from '../../lib/types.ts'

const statusConfig: Record<AdoptionStatus, { classes: string; icon: string }> =
    {
        Available: {
            classes: 'bg-primary/10 text-primary border-primary/20',
            icon: 'check_circle',
        },
        Pending: {
            classes: 'bg-warm-blush text-brown border-brown/20',
            icon: 'history_2',
        },
        Adopted: {
            classes: 'bg-neutral-200 text-neutral-600',
            icon: 'favorite_border',
        },
        Rejected: {
            classes: 'bg-red/10 text-red border-red/20',
            icon: 'cancel',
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
            <span className="material-icons-outlined icon-xs">{icon}</span>
            {status}
        </span>
    )
}

export default StatusBadge
