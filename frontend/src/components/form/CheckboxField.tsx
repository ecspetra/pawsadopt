import type { ComponentProps } from 'react'
import FieldError from './FieldError.tsx'

interface CheckboxFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
    label: string
    error?: string
}

// A single checkbox with its label on the right and its error underneath
const CheckboxField = ({ label, error, ...props }: CheckboxFieldProps) => (
    <label className="flex flex-wrap items-center gap-2 text-sm">
        <input type="checkbox" aria-invalid={!!error} {...props} />
        {label}
        <FieldError message={error} />
    </label>
)

export default CheckboxField
