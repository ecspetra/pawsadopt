import type { ComponentProps } from 'react'
import FormField from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'
import { useFieldError } from './useFieldError.ts'

interface TextFieldProps extends ComponentProps<'input'> {
    label?: string
    error?: string
}

const TextField = ({
    label,
    error,
    className,
    type = 'text',
    ...props
}: TextFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <FormField
            label={label}
            error={error}
            errorId={errorId}
            className={className}
        >
            <input
                type={type}
                className={inputClassName}
                {...errorProps}
                {...props}
            />
        </FormField>
    )
}

export default TextField
