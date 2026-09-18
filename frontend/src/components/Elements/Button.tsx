import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary'

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        'rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50',
    secondary:
        'text-sm font-medium text-neutral-500 hover:text-neutral-700 disabled:opacity-50',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
}

function Button({
    variant = 'primary',
    className = '',
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`${variantStyles[variant]} ${className}`.trim()}
            {...props}
        />
    )
}

export default Button
