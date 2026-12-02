import { cn } from '../../lib/cn.ts'

export type ButtonVariant =
    'primary' | 'secondary' | 'secondaryIcon' | 'tertiary' | 'text' | 'icon'

export type ButtonSize = 'large' | 'small'

const disabledStyles =
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:pointer-events-none disabled:pointer-events-none'

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        'relative overflow-hidden rounded-full flex justify-center items-center gap-2 bg-primary duration-300 cursor-pointer font-normal text-text-primary hover:brightness-90',
    secondary:
        'rounded-full flex justify-center items-center gap-2 cursor-pointer duration-300 bg-neutral-200 font-normal hover:brightness-90',
    secondaryIcon:
        'rounded-full bg-neutral-200 duration-300 cursor-pointer hover:brightness-90 flex-none',
    tertiary:
        'rounded-xl flex justify-center items-center gap-2 cursor-pointer duration-300 bg-white border border-neutral-200 font-normal hover:brightness-90 hover:border-transparent',
    text: 'flex justify-center items-center gap-2 cursor-pointer duration-300 font-medium',
    icon: 'cursor-pointer duration-300 rounded-full flex-none bg-white hover:brightness-90 hover:text-text-primary text-neutral-500',
}

const sizeStyles: Record<ButtonVariant, Record<ButtonSize, string>> = {
    primary: { large: 'px-6 h-12 text-base', small: 'px-4 py-2 text-sm' },
    secondary: { large: 'px-6 h-12 text-base', small: 'px-4 py-1 text-sm' },
    secondaryIcon: { large: 'size-12 text-xl', small: 'size-10 text-xl' },
    tertiary: { large: 'px-6 h-12 text-base', small: 'px-4 py-1 text-sm' },
    text: { large: 'text-base', small: 'text-sm' },
    icon: { large: 'size-10 text-xl', small: 'size-8 text-base' },
}

export const iconSizeStyles: Partial<
    Record<ButtonVariant, Partial<Record<ButtonSize, string>>>
> = {
    secondary: { large: 'text-lg' },
}

export const getButtonClassName = (
    variant: ButtonVariant,
    size: ButtonSize,
    className?: string,
) =>
    cn(
        variantStyles[variant],
        sizeStyles[variant][size],
        disabledStyles,
        className,
    )
