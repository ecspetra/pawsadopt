import type { ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { cn } from '../../lib/cn.ts'
import {
    type ButtonSize,
    type ButtonVariant,
    iconSizeStyles,
} from './buttonStyles.ts'

export interface ButtonIconProps {
    icon?: IconDefinition
    iconClassName?: string
    iconPosition?: 'start' | 'end'
}

interface ButtonContentProps extends ButtonIconProps {
    variant: ButtonVariant
    size: ButtonSize
    children?: ReactNode
}

/** Shared by Button and ButtonLink */
const ButtonContent = ({
    icon,
    iconClassName,
    iconPosition = 'start',
    variant,
    size,
    children,
}: ButtonContentProps) => {
    if (!icon) return children

    const iconElement = (
        <FontAwesomeIcon
            icon={icon}
            className={
                cn(iconSizeStyles[variant]?.[size], iconClassName) || undefined
            }
            aria-hidden="true"
        />
    )

    return (
        <>
            {iconPosition === 'start' && iconElement}
            {children}
            {iconPosition === 'end' && iconElement}
        </>
    )
}

export default ButtonContent
