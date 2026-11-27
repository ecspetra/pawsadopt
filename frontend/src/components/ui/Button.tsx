import type { ButtonHTMLAttributes } from 'react'
import {
    type ButtonSize,
    type ButtonVariant,
    getButtonClassName,
} from './buttonStyles.ts'
import ButtonContent, { type ButtonIconProps } from './ButtonContent.tsx'
import Loader from './Loader.tsx'

export interface ButtonProps
    extends
        Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled'>,
        ButtonIconProps {
    variant?: ButtonVariant
    type?: 'button' | 'submit'
    size?: ButtonSize
    isDisabled?: boolean
    isLoading?: boolean
}

const Button = ({
    variant = 'primary',
    className,
    type = 'button',
    size = 'large',
    isDisabled = false,
    isLoading = false,
    icon,
    iconClassName,
    iconPosition,
    children,
    ...props
}: ButtonProps) => (
    <button
        type={type}
        disabled={isDisabled || isLoading}
        aria-busy={isLoading || undefined}
        className={getButtonClassName(variant, size, className)}
        {...props}
    >
        {isLoading ? (
            <Loader />
        ) : (
            <ButtonContent
                icon={icon}
                iconClassName={iconClassName}
                iconPosition={iconPosition}
                variant={variant}
                size={size}
            >
                {children}
            </ButtonContent>
        )}
    </button>
)

export default Button
