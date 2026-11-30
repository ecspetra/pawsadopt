import type { ComponentProps } from 'react'
import FormField, { type FieldProps } from './FormField.tsx'
import Select from './Select.tsx'

export type SelectOption = string | { value: string; label: string }

const toOption = (option: SelectOption) =>
    typeof option === 'string' ? { value: option, label: option } : option

interface SelectFieldProps extends ComponentProps<'select'>, FieldProps {
    options: readonly SelectOption[]
}

const SelectField = ({
    label,
    error,
    className,
    options,
    ...props
}: SelectFieldProps) => (
    <FormField label={label} error={error} className={className}>
        {(controlProps) => (
            <Select {...controlProps} {...props}>
                {options.map(toOption).map(({ value, label: text }) => (
                    <option key={value} value={value}>
                        {text}
                    </option>
                ))}
            </Select>
        )}
    </FormField>
)

export default SelectField
