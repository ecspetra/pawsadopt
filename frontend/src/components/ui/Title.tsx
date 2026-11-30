import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../../lib/cn.ts'

export type TitleVariant = 'h1' | 'h2' | 'h3'

const titleVariantStyles: Record<TitleVariant, string> = {
    h1: 'text-3xl font-semibold gap-1 sm:text-4xl',
    h2: 'text-xl font-semibold gap-1 sm:text-2xl',
    h3: 'text-xl font-medium gap-1',
}

interface TitleProps extends ComponentPropsWithoutRef<'h1'> {
    titleVariant?: TitleVariant
}

const Title = ({ titleVariant = 'h1', className, ...props }: TitleProps) => {
    const Heading = titleVariant

    return (
        <Heading
            className={cn(titleVariantStyles[titleVariant], className)}
            {...props}
        />
    )
}

export default Title
