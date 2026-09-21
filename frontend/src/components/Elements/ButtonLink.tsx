import { Link, type LinkProps } from 'react-router'
import { variantStyles, type ButtonVariant } from './buttonStyles.ts'

interface ButtonLinkProps extends LinkProps {
    variant?: ButtonVariant
}

const ButtonLink = ({
    variant = 'primary',
    className = '',
    ...props
}: ButtonLinkProps) => (
    <Link
        className={`${variantStyles[variant]} ${className}`.trim()}
        {...props}
    />
)

export default ButtonLink
