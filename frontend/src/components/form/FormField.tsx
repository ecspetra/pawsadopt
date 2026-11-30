import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import FieldError from './FieldError.tsx'
import { type FieldErrorProps, useFieldError } from './useFieldError.ts'

export interface FieldProps {
    label?: string
    error?: string
}

interface FormFieldProps extends FieldProps {
    className?: string
    children: (controlProps: FieldErrorProps) => ReactNode
}

const FormField = ({ label, error, className, children }: FormFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <div className={cn('flex flex-col gap-1 text-sm', className)}>
            <label className="flex flex-col gap-1">
                {label && <span className="text-neutral-500">{label}</span>}
                {children(errorProps)}
            </label>
            <FieldError id={errorId} message={error} />
        </div>
    )
}

export default FormField
