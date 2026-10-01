import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { cn } from '../../lib/cn.ts'

interface BadgeProps {
    icon?: IconDefinition
    className?: string
    children: ReactNode
}

const Badge = ({ icon, className, children }: BadgeProps) => (
    <span
        className={cn(
            'flex w-fit shrink-0 items-center gap-1 rounded-full border px-3 py-0.5 text-sm font-medium',
            className,
        )}
    >
        {icon && <FontAwesomeIcon icon={icon} className="text-xs" />}
        {children}
    </span>
)

export default Badge
