export type LoaderVariant = 'inline' | 'block'

export const loaderVariantStyles: Record<LoaderVariant, string> = {
    inline: '',
    block: 'flex w-full h-full items-center flex-1 justify-center py-16 text-3xl',
}
