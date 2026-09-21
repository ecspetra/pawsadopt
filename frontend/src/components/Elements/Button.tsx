import type { ButtonHTMLAttributes } from 'react'
import { variantStyles, type ButtonVariant } from './buttonStyles.ts'

type ButtonType = 'button' | 'submit'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    type?: ButtonType
}

const Button = ({
    variant = 'primary',
    className = '',
    type = 'button',
    onClick = () => {},
    children,
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            {...props}
            className={`${variantStyles[variant]} ${className}`.trim()}
        >
            {children}
        </button>
    )
}

export default Button
