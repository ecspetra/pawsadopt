import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'
import FormField, { type FieldProps } from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'

type TextAreaFieldProps = ComponentProps<'textarea'> & FieldProps

const TextAreaField = ({
    label,
    error,
    className,
    rows = 5,
    ...props
}: TextAreaFieldProps) => (
    <FormField label={label} error={error} className={className}>
        {(controlProps) => (
            <textarea
                rows={rows}
                className={cn(inputClassName, 'h-auto resize-y')}
                {...controlProps}
                {...props}
            />
        )}
    </FormField>
)

export default TextAreaField
