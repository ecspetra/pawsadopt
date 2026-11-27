import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import FieldError from './FieldError.tsx'

interface FormFieldProps {
    label?: string
    error?: string
    errorId: string
    className?: string
    children: ReactNode
}

/** The label wraps the control; the error stays outside it so it isn't read as part of the field name */
const FormField = ({
    label,
    error,
    errorId,
    className,
    children,
}: FormFieldProps) => (
    <div className={cn('flex flex-col gap-1 text-sm', className)}>
        <label className="flex flex-col gap-1">
            {label && <span className="text-neutral-500">{label}</span>}
            {children}
        </label>
        <FieldError id={errorId} message={error} />
    </div>
)

export default FormField
