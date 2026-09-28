import type { ButtonHTMLAttributes } from 'react'
import {
    type ButtonSize,
    type ButtonVariant,
    getButtonClassName,
} from './buttonStyles.ts'
import ButtonContent, { type ButtonIconProps } from './ButtonContent.tsx'

type ButtonType = 'button' | 'submit'

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonIconProps {
    variant?: ButtonVariant
    type?: ButtonType
    size?: ButtonSize
    isDisabled?: boolean
    classNames?: string
}

const Button = ({
    variant = 'primary',
    classNames = '',
    type = 'button',
    size = 'large',
    onClick = () => {},
    isDisabled = false,
    icon,
    iconClassName,
    iconPosition,
    children,
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={isDisabled}
            {...props}
            className={getButtonClassName(variant, size, classNames)}
        >
            <ButtonContent
                icon={icon}
                iconClassName={iconClassName}
                iconPosition={iconPosition}
                variant={variant}
                size={size}
            >
                {children}
            </ButtonContent>
        </button>
    )
}

export default Button
