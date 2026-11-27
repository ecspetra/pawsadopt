import type { ComponentProps } from 'react'
import FormField from './FormField.tsx'
import Select from './Select.tsx'
import { useFieldError } from './useFieldError.ts'

export type SelectOption = string | { value: string; label: string }

interface SelectFieldProps extends ComponentProps<'select'> {
    label?: string
    error?: string
    options: readonly SelectOption[]
}

const SelectField = ({
    label,
    error,
    className,
    options,
    ...props
}: SelectFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <FormField
            label={label}
            error={error}
            errorId={errorId}
            className={className}
        >
            <Select {...errorProps} {...props}>
                {options.map((option) => {
                    const { value, label: text } =
                        typeof option === 'string'
                            ? { value: option, label: option }
                            : option

                    return (
                        <option key={value} value={value}>
                            {text}
                        </option>
                    )
                })}
            </Select>
        </FormField>
    )
}

export default SelectField
