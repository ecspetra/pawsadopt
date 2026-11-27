import { Link, type LinkProps } from 'react-router'
import {
    type ButtonSize,
    type ButtonVariant,
    getButtonClassName,
} from './buttonStyles.ts'
import ButtonContent, { type ButtonIconProps } from './ButtonContent.tsx'

interface ButtonLinkProps
    extends Omit<LinkProps, 'className'>, ButtonIconProps {
    variant?: ButtonVariant
    size?: ButtonSize
    isDisabled?: boolean
    className?: string
}

/** A link styled as a button. Disabled links stay visible but can't be focused or followed */
const ButtonLink = ({
    variant = 'primary',
    size = 'large',
    className,
    isDisabled = false,
    onClick,
    icon,
    iconClassName,
    iconPosition,
    children,
    ...props
}: ButtonLinkProps) => (
    <Link
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(event) => {
            if (isDisabled) {
                event.preventDefault()
                return
            }
            onClick?.(event)
        }}
        className={getButtonClassName(variant, size, className)}
        {...props}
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
    </Link>
)

export default ButtonLink
