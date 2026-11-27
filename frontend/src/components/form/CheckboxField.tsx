import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'
import FieldError from './FieldError.tsx'
import { useFieldError } from './useFieldError.ts'

interface CheckboxFieldProps extends Omit<ComponentProps<'input'>, 'type'> {
    label: string
    error?: string
}

const CheckboxField = ({
    label,
    error,
    className,
    ...props
}: CheckboxFieldProps) => {
    const { errorId, errorProps } = useFieldError(error)

    return (
        <div
            className={cn(
                'flex flex-wrap items-center gap-2 text-sm',
                className,
            )}
        >
            <label className="flex grow items-center gap-2">
                <input type="checkbox" {...errorProps} {...props} />
                {label}
            </label>
            <FieldError id={errorId} message={error} />
        </div>
    )
}

export default CheckboxField
