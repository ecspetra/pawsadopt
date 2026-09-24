import type { ButtonHTMLAttributes } from 'react'
import {
    type ButtonSize,
    type ButtonVariant,
    getButtonClassName,
} from './buttonStyles.ts'

type ButtonType = 'button' | 'submit'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    type?: ButtonType
    size?: ButtonSize
    isDisabled?: boolean
}

const Button = ({
    variant = 'primary',
    className = '',
    type = 'button',
    size = 'large',
    onClick = () => {},
    isDisabled = false,
    children,
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={isDisabled}
            {...props}
            className={getButtonClassName(variant, size, className)}
        >
            {children}
        </button>
    )
}

export default Button
