import type { ComponentPropsWithoutRef } from 'react'

type TitleVariant = 'h1' | 'h2' | 'h3'

const variantStyles: Record<TitleVariant, string> = {
    h1: 'text-3xl font-semibold text-neutral-900',
    h2: 'text-2xl font-semibold text-neutral-900',
    h3: 'text-xl text-neutral-900',
}

interface TitleProps extends ComponentPropsWithoutRef<'h1'> {
    titleVariant?: TitleVariant
}

const Title = ({
    titleVariant = 'h1',
    className = '',
    ...props
}: TitleProps) => {
    const Tag = titleVariant

    return (
        <Tag
            className={`${variantStyles[titleVariant]} ${className}`.trim()}
            {...props}
        />
    )
}

export default Title
