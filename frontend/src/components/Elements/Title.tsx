import type { ComponentPropsWithoutRef } from 'react'

type TitleVariant = 'h1' | 'h2' | 'h3' | 'h3-light'

const variantTags = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    'h3-light': 'h3',
} as const satisfies Record<TitleVariant, string>

const variantStyles: Record<TitleVariant, string> = {
    h1: 'text-4xl font-semibold flex justify-start items-center gap-1',
    h2: 'text-2xl font-semibold flex justify-start items-center gap-1',
    h3: 'text-xl font-medium flex justify-start items-center gap-1',
    'h3-light': 'text-xl font-light flex justify-start items-center gap-1',
}

interface TitleProps extends ComponentPropsWithoutRef<'h1'> {
    titleVariant?: TitleVariant
    classNames?: string
}

const Title = ({
    titleVariant = 'h1',
    classNames = '',
    ...props
}: TitleProps) => {
    const Tag = variantTags[titleVariant]

    return (
        <Tag
            className={`${variantStyles[titleVariant]} ${classNames}`.trim()}
            {...props}
        />
    )
}

export default Title
