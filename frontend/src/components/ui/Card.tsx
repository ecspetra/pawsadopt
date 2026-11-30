import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'

interface CardProps extends ComponentProps<'div'> {
    as?: 'div' | 'section'
}

const Card = ({ as: Element = 'div', className, ...props }: CardProps) => (
    <Element
        className={cn(
            'rounded-3xl border border-neutral-200 bg-white',
            className,
        )}
        {...props}
    />
)

export default Card
