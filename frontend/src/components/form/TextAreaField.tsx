import type { ComponentProps } from 'react'
import FormField from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'

interface TextAreaFieldProps extends ComponentProps<'textarea'> {
    label?: string
    error?: string
}

const TextAreaField = ({
    label,
    error,
    rows = 5,
    ...props
}: TextAreaFieldProps) => (
    <FormField label={label} error={error}>
        <textarea
            rows={rows}
            aria-invalid={!!error}
            className={`${inputClassName} h-auto resize-y`}
            {...props}
        />
    </FormField>
)

export default TextAreaField
