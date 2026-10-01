import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import FieldError from './FieldError.tsx'

interface FormFieldProps {
    label?: string
    error?: string
    children: ReactNode
    classNames?: string
}

// Label, control and error in one <label>, so clicking the label focuses the control
const FormField = ({ label, error, children, classNames }: FormFieldProps) => (
    <label className={cn('flex flex-col gap-1 text-sm', classNames)}>
        {label && <span className="text-neutral-500">{label}</span>}
        {children}
        <FieldError message={error} />
    </label>
)

export default FormField
