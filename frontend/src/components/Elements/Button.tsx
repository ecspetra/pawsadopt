import type { ButtonHTMLAttributes } from 'react'
import { type ButtonVariant, variantStyles } from './buttonStyles.ts'

type ButtonType = 'button' | 'submit'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    type?: ButtonType
    isDisabled?: boolean
}

const Button = ({
    variant = 'primary',
    className = '',
    type = 'button',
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
            className={`${variantStyles[variant]} ${className}`.trim()}
        >
            {children}
        </button>
    )
}

export default Button
