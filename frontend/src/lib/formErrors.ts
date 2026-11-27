import type {
    FieldErrors,
    FieldValues,
    Path,
    UseFormSetError,
} from 'react-hook-form'
import { ApiError } from '../api/client.ts'

const FIX_FIELDS_MESSAGE = 'Please fix the highlighted fields'

/** Maps API validation issues onto the form's fields; anything else is shown as a form-level error */
export const setServerErrors = <T extends FieldValues>(
    error: Error,
    setError: UseFormSetError<T>,
    schema: { shape: object },
) => {
    const fields = Object.keys(schema.shape)
    const isFormField = (name: string): name is Path<T> => fields.includes(name)
    const issues = error instanceof ApiError ? error.issues : []
    const unmatched: string[] = []

    for (const { path, message } of issues) {
        const field = path.split('.')[0] ?? ''

        if (isFormField(field)) {
            setError(field, { type: 'server', message })
        } else {
            unmatched.push(path ? `${path}: ${message}` : message)
        }
    }

    if (issues.length > 0 && unmatched.length === 0) return

    setError('root.server', {
        type: 'server',
        message: unmatched.length > 0 ? unmatched.join('. ') : error.message,
    })
}

export const getFormErrorMessage = (errors: FieldErrors) => {
    const serverMessage = errors.root?.server?.message
    if (serverMessage) return serverMessage

    const hasFieldErrors = Object.keys(errors).some((key) => key !== 'root')
    return hasFieldErrors ? FIX_FIELDS_MESSAGE : undefined
}
