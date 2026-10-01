import type { ReactNode } from 'react'
import FieldError from './FieldError.tsx'

interface FormFieldsetProps {
    legend: string
    error?: string
    children: ReactNode
}

// A group of checkboxes (or radios) that shares one legend and one error
const FormFieldset = ({ legend, error, children }: FormFieldsetProps) => (
    <fieldset className="flex flex-col gap-2" aria-invalid={!!error}>
        <legend className="mb-2 text-sm text-neutral-500">{legend}</legend>
        {children}
        <FieldError message={error} />
    </fieldset>
)

export default FormFieldset
