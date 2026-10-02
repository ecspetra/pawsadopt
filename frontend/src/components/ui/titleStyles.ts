export type TitleVariant = 'h1' | 'h2' | 'h3' | 'h3-light'

export const titleVariantTags = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    'h3-light': 'h3',
} as const satisfies Record<TitleVariant, string>

export const titleVariantStyles: Record<TitleVariant, string> = {
    h1: 'text-4xl font-semibold gap-1',
    h2: 'text-2xl font-semibold gap-1',
    h3: 'text-xl font-medium gap-1',
    'h3-light': 'text-xl font-light gap-1',
}
