import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { cn } from '../../lib/cn.ts'

interface IconTextProps {
    icon: IconDefinition
    iconClassName?: string
    className?: string
    children: ReactNode
}

const IconText = ({
    icon,
    iconClassName,
    className,
    children,
}: IconTextProps) => (
    <p className={cn('flex items-center gap-1', className)}>
        <FontAwesomeIcon icon={icon} className={iconClassName} />
        {children}
    </p>
)

export default IconText
