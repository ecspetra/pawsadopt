import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

interface ContainerProps {
    children: ReactNode
    className?: string
}

const Container = ({ children, className }: ContainerProps) => (
    <div
        className={cn(
            'mx-auto flex w-full max-w-6xl flex-1 flex-col px-4',
            className,
        )}
    >
        {children}
    </div>
)

export default Container
