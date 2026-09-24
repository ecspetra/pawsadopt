import { Link, type LinkProps } from 'react-router'
import {
    type ButtonSize,
    type ButtonVariant,
    getButtonClassName,
} from './buttonStyles.ts'

interface ButtonLinkProps extends LinkProps {
    variant?: ButtonVariant
    size?: ButtonSize
    isDisabled?: boolean
}

const ButtonLink = ({
    variant = 'primary',
    size = 'large',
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
        className={getButtonClassName(variant, size, className)}
        {...props}
    />
)

export default ButtonLink
