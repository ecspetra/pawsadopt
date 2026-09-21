import type { ReactNode } from 'react'

export const inputClassName =
    'rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900'

interface FormFieldProps {
    label: string
    error?: string
    children: ReactNode
}

const FormField = ({ label, error, children }: FormFieldProps) => (
    <label className="flex flex-col gap-1 text-sm text-neutral-700">
        {label}
        {children}
        {error && (
            <span role="alert" className="text-xs text-red-600">
                {error}
            </span>
        )}
    </label>
)

export default FormField
