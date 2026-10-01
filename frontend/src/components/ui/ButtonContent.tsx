import type { ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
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

const ButtonContent = ({
    icon,
    iconClassName,
    iconPosition = 'start',
    variant,
    size,
    children,
}: ButtonIconProps & {
    variant: ButtonVariant
    size: ButtonSize
    children?: ReactNode
}) => {
    if (!icon) return <>{children}</>

    const className = [iconSizeStyles[variant]?.[size], iconClassName]
        .filter(Boolean)
        .join(' ')

    const iconElement = (
        <FontAwesomeIcon
            icon={icon}
            className={className || undefined}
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
