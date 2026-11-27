import { type ReactNode, useId } from 'react'
import FieldError from './FieldError.tsx'

interface FormFieldsetProps {
    legend: string
    error?: string
    children: ReactNode
}

const FormFieldset = ({ legend, error, children }: FormFieldsetProps) => {
    const errorId = useId()

    return (
        <fieldset
            className="flex flex-col gap-2"
            aria-describedby={error ? errorId : undefined}
        >
            <legend className="mb-2 text-sm text-neutral-500">{legend}</legend>
            {children}
            <FieldError id={errorId} message={error} />
        </fieldset>
    )
}

export default FormFieldset
