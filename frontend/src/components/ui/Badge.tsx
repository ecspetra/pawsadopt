import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { cn } from '../../lib/cn.ts'

export type BadgeTone = 'positive' | 'success' | 'info' | 'warning' | 'danger'

const toneStyles: Record<BadgeTone, string> = {
    positive: 'bg-primary/10 text-secondary border-secondary/20',
    success: 'bg-primary/10 text-blue border-blue/20',
    info: 'bg-blue/10 text-blue border-blue/20',
    warning: 'bg-warm-blush text-brown border-brown/20',
    danger: 'bg-red/10 text-red border-red/20',
}

interface BadgeProps {
    tone: BadgeTone
    icon?: IconDefinition
    className?: string
    children: ReactNode
}

const Badge = ({ tone, icon, className, children }: BadgeProps) => (
    <span
        className={cn(
            'flex w-fit shrink-0 items-center gap-1 rounded-full border px-3 py-0.5 text-sm font-medium',
            toneStyles[tone],
            className,
        )}
    >
        {icon && <FontAwesomeIcon icon={icon} className="text-xs" />}
        {children}
    </span>
)

export default Badge
