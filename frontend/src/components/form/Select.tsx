import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { inputClassName } from './inputStyles.ts'

// Native select with the same chevron as MultiSelect instead of the browser's arrow
const Select = ({ className = '', ...props }: ComponentProps<'select'>) => (
    <div className="relative flex">
        <select
            className={`${inputClassName} w-full cursor-pointer appearance-none pr-10 ${className}`.trim()}
            {...props}
        />
        <FontAwesomeIcon
            icon={faChevronDown}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs"
        />
    </div>
)

export default Select
