import { useId } from 'react'

export interface FieldErrorProps {
    'aria-invalid': boolean
    'aria-describedby': string | undefined
}

export const useFieldError = (error?: string) => {
    const errorId = useId()
    const errorProps: FieldErrorProps = {
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
    }

    return { errorId, errorProps }
}
