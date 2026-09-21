import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary'
type ButtonType = 'button' | 'submit'

export const variantStyles: Record<ButtonVariant, string> = {
    primary:
        'rounded-xl bg-primary duration-300 cursor-pointer px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50',
    secondary:
        'text-sm font-medium text-neutral-500 hover:text-neutral-700 disabled:opacity-50',
}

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
