import type { ComponentProps } from 'react'
import FormField, { type FieldProps } from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'

type TextFieldProps = ComponentProps<'input'> & FieldProps

const TextField = ({
    label,
    error,
    className,
    type = 'text',
    ...props
}: TextFieldProps) => (
    <FormField label={label} error={error} className={className}>
        {(controlProps) => (
            <input
                type={type}
                className={inputClassName}
                {...controlProps}
                {...props}
            />
        )}
    </FormField>
)

export default TextField
