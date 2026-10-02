export type TagVariant = 'filled' | 'outline'

export const tagVariantStyles: Record<TagVariant, string> = {
    filled: 'bg-neutral-200',
    outline: 'border border-neutral-200 first-letter:uppercase',
}
