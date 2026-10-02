import type { ComponentPropsWithoutRef } from 'react'
import {
    type TitleVariant,
    titleVariantStyles,
    titleVariantTags,
} from './titleStyles.ts'

interface TitleProps extends ComponentPropsWithoutRef<'h1'> {
    titleVariant?: TitleVariant
    classNames?: string
}

const Title = ({
    titleVariant = 'h1',
    classNames = '',
    ...props
}: TitleProps) => {
    const Tag = titleVariantTags[titleVariant]

    return (
        <Tag
            className={`${titleVariantStyles[titleVariant]} ${classNames}`.trim()}
            {...props}
        />
    )
}

export default Title
