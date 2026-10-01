import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import { inputClassName } from './inputStyles.ts'

// Native date input with our own calendar icon. The browser's indicator stays
// in place but transparent, so clicking the icon still opens the picker
const DateInput = ({
    className = '',
    ...props
}: Omit<ComponentProps<'input'>, 'type'>) => (
    <div className="relative flex">
        <input
            type="date"
            className={`${inputClassName} w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 ${className}`.trim()}
            {...props}
        />
        <FontAwesomeIcon
            icon={faCalendar}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500"
        />
    </div>
)

export default DateInput
