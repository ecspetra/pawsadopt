import { Link, type LinkProps } from 'react-router'
import { type ButtonVariant, variantStyles } from './buttonStyles.ts'

interface ButtonLinkProps extends LinkProps {
    variant?: ButtonVariant
    isDisabled?: boolean
}

const ButtonLink = ({
    variant = 'primary',
    className = '',
    isDisabled = false,
    onClick,
    ...props
}: ButtonLinkProps) => (
    <Link
        aria-disabled={isDisabled}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(e) => {
            if (isDisabled) {
                e.preventDefault()
                return
            }
            onClick?.(e)
        }}
        className={`${variantStyles[variant]} ${className}`.trim()}
        {...props}
    />
)

export default ButtonLink
