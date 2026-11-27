import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import { cn } from '../../lib/cn.ts'
import FormField from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'
import { useFieldError } from './useFieldError.ts'

interface DateFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
    label?: string
    error?: string
}

/** Native date input with the browser's picker icon replaced by ours */
const DateField = ({ label, error, className, ...props }: DateFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <FormField
            label={label}
            error={error}
            errorId={errorId}
            className={className}
        >
            <div className="relative flex">
                <input
                    type="date"
                    className={cn(
                        inputClassName,
                        'w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0',
                    )}
                    {...errorProps}
                    {...props}
                />
                <FontAwesomeIcon
                    icon={faCalendar}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500"
                />
            </div>
        </FormField>
    )
}

export default DateField
