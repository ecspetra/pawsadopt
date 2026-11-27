import type { ComponentProps } from 'react'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { cn } from '../../lib/cn.ts'
import Button from '../ui/Button.tsx'
import FieldError from './FieldError.tsx'
import { searchInputClassName } from './inputStyles.ts'
import { useFieldError } from './useFieldError.ts'

interface SearchFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
    error?: string
    hasValue: boolean
    onClear: () => void
}

/** Labelled through aria-label; not wrapped in a <label> because it contains the clear button */
const SearchField = ({
    error,
    className,
    hasValue,
    onClear,
    ...props
}: SearchFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <div className={cn('flex flex-col gap-1 text-sm', className)}>
            <div className="relative">
                <input
                    type="search"
                    className={cn(
                        searchInputClassName,
                        'w-full pr-12 [&::-webkit-search-cancel-button]:appearance-none',
                    )}
                    {...errorProps}
                    {...props}
                />
                {hasValue && (
                    <Button
                        variant="icon"
                        onClick={onClear}
                        aria-label="Clear search"
                        icon={faXmark}
                        className="absolute top-1/2 right-2 -translate-y-1/2 bg-transparent!"
                    />
                )}
            </div>
            <FieldError id={errorId} message={error} />
        </div>
    )
}

export default SearchField
