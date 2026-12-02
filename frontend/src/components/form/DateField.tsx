import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import { cn } from '../../lib/cn.ts'
import FormField, { type FieldProps } from './FormField.tsx'
import { inputClassName } from './inputStyles.ts'

type DateFieldProps = Omit<ComponentProps<'input'>, 'type'> & FieldProps

const DateField = ({ label, error, className, ...props }: DateFieldProps) => (
    <FormField label={label} error={error} className={className}>
        {(controlProps) => (
            <div className="relative flex">
                <input
                    type="date"
                    className={cn(
                        inputClassName,
                        'w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0',
                    )}
                    {...controlProps}
                    {...props}
                />
                <FontAwesomeIcon
                    icon={faCalendar}
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-500"
                />
            </div>
        )}
    </FormField>
)

export default DateField
