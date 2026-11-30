import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'

interface ErrorMessageProps {
    className?: string
    children: ReactNode
}

const ErrorMessage = ({ className, children }: ErrorMessageProps) => (
    <p role="alert" className={cn('text-sm', className)}>
        {children}
    </p>
)

export default ErrorMessage
