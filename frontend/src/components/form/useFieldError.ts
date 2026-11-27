import { useId } from 'react'

/** Links a control to its error message for assistive technology */
export const useFieldError = (error?: string) => {
    const errorId = useId()

    return {
        errorId,
        errorProps: {
            'aria-invalid': Boolean(error),
            'aria-describedby': error ? errorId : undefined,
        },
    }
}
