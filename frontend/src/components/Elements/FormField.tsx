import type { ReactNode } from 'react'
import type { FieldErrors } from 'react-hook-form'
import { getFormErrorMessage } from '../../lib/formErrors.ts'

export const inputClassName =
    'rounded-xl border border-neutral-200 bg-white px-4 py-3 h-12 text-base font-normal aria-invalid:border-red'

export const searchInputClassName =
    'rounded-xl border border-transparent bg-neutral-100 px-4 h-12 text-base font-normal'

export const FieldError = ({ message }: { message?: string }) =>
    message ? (
        <span role="alert" className="text-xs text-red">
            {message}
        </span>
    ) : null

interface FormFieldProps {
    label?: string
    error?: string
    children: ReactNode
    classNames?: string
}

const FormField = ({
    label,
    error,
    children,
    classNames = '',
}: FormFieldProps) => (
    <label className={`flex flex-col gap-1 text-sm ${classNames}`.trim()}>
        {label && <span className="text-neutral-500">{label}</span>}
        {children}
        <FieldError message={error} />
    </label>
)

// A group of checkboxes (or radios) that shares one legend and one error
interface FormFieldsetProps {
    legend: string
    error?: string
    children: ReactNode
}

export const FormFieldset = ({
    legend,
    error,
    children,
}: FormFieldsetProps) => (
    <fieldset className="flex flex-col gap-2" aria-invalid={!!error}>
        <legend className="mb-2 text-sm text-neutral-500">{legend}</legend>
        {children}
        <FieldError message={error} />
    </fieldset>
)

// A single checkbox with its label on the right and its error underneath
interface CheckboxFieldProps {
    label: ReactNode
    error?: string
    children: ReactNode
}

export const CheckboxField = ({
    label,
    error,
    children,
}: CheckboxFieldProps) => (
    <div className="flex flex-col gap-1">
        <label className="flex items-center gap-2 text-sm">
            {children}
            {label}
        </label>
        <FieldError message={error} />
    </div>
)

// Form-level message: a request error, or a hint that some fields need fixing.
// Pass `message` instead of `errors` for forms without fields (e.g. a delete confirmation)
interface FormErrorProps {
    errors?: FieldErrors
    message?: string
}

export const FormError = ({ errors, message }: FormErrorProps) => {
    const text = message ?? (errors && getFormErrorMessage(errors))

    if (!text) return null

    return (
        <p role="alert" className="text-sm text-red">
            {text}
        </p>
    )
}

export default FormField
