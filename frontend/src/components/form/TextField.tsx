import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'
import FormField from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'

interface TextFieldProps extends ComponentProps<'input'> {
    label?: string
    error?: string
    classNames?: string
}

// Labelled input for register(): <TextField label="Email" {...register('email')} />
const TextField = ({
    label,
    error,
    classNames,
    className,
    type = 'text',
    ...props
}: TextFieldProps) => (
    <FormField label={label} error={error} classNames={classNames}>
        <input
            type={type}
            aria-invalid={!!error}
            className={cn(inputClassName, className)}
            {...props}
        />
    </FormField>
)

export default TextField
