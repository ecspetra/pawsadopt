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
    classNames?: string
}

const ButtonLink = ({
    variant = 'primary',
    size = 'large',
    classNames = '',
    isDisabled = false,
    onClick,
    icon,
    iconClassName,
    iconPosition,
    children,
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
        className={getButtonClassName(variant, size, classNames)}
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
