import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'
import FormField from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'
import { useFieldError } from './useFieldError.ts'

interface TextAreaFieldProps extends ComponentProps<'textarea'> {
    label?: string
    error?: string
}

const TextAreaField = ({
    label,
    error,
    className,
    rows = 5,
    ...props
}: TextAreaFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <FormField
            label={label}
            error={error}
            errorId={errorId}
            className={className}
        >
            <textarea
                rows={rows}
                className={cn(inputClassName, 'h-auto resize-y')}
                {...errorProps}
                {...props}
            />
        </FormField>
    )
}

export default TextAreaField
