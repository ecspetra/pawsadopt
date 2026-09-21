export type ButtonVariant = 'primary' | 'secondary'

export const variantStyles: Record<ButtonVariant, string> = {
    primary:
        'rounded-xl bg-primary duration-300 cursor-pointer px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50',
    secondary:
        'text-sm font-medium text-neutral-500 hover:text-neutral-700 disabled:opacity-50',
}
