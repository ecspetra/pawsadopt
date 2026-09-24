import type { ReactNode } from 'react'

export const inputClassName =
    'rounded-xl border border-neutral-200 bg-white px-4 h-12 text-base font-normal'

export const searchInputClassName =
    'rounded-xl border border-transparent bg-neutral-100 px-4 h-12 text-base font-normal'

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
        {error && (
            <span role="alert" className="text-xs">
                {error}
            </span>
        )}
    </label>
)

export default FormField
