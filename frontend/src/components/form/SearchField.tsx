import type { ComponentProps } from 'react'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { cn } from '../../lib/cn.ts'
import Button from '../ui/Button.tsx'
import FormField from './FormField.tsx'
import { searchInputClassName } from './inputStyles.ts'

interface SearchFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
    error?: string
    classNames?: string
    // Shows the clear button; the parent knows the value when the input is registered
    hasValue: boolean
    onClear: () => void
}

// Search input with the same ✕ as the modal's close button instead of the browser's own
const SearchField = ({
    error,
    classNames,
    className,
    hasValue,
    onClear,
    ...props
}: SearchFieldProps) => (
    <FormField error={error} classNames={classNames}>
        <div className="relative">
            <input
                type="search"
                aria-invalid={!!error}
                className={cn(
                    searchInputClassName,
                    'w-full pr-12 [&::-webkit-search-cancel-button]:appearance-none',
                    className,
                )}
                {...props}
            />
            {hasValue && (
                <Button
                    variant="icon"
                    onClick={onClear}
                    aria-label="Clear search"
                    icon={faXmark}
                    classNames="absolute top-1/2 right-2 -translate-y-1/2 bg-transparent!"
                />
            )}
        </div>
    </FormField>
)

export default SearchField
