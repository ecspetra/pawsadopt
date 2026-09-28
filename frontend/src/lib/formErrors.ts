import type {
    FieldErrors,
    FieldValues,
    Path,
    UseFormSetError,
} from 'react-hook-form'
import { ApiError } from './api.ts'

// react-hook-form keeps errors that don't belong to a field under `root`;
// they are cleared automatically on the next submit
const SERVER_ERROR = 'root.server'

const FIX_FIELDS_MESSAGE = 'Please fix the highlighted fields'

/**
 * Shows a failed request in the form: each server issue under its field,
 * everything else (non-validation errors, issues for fields the form doesn't have)
 * as a form-level message.
 *
 * `fields` are the form's field names, usually Object.keys(schema.shape).
 */
export const setServerErrors = <T extends FieldValues>(
    error: Error,
    setError: UseFormSetError<T>,
    fields: readonly string[],
) => {
    const issues = error instanceof ApiError ? error.issues : []
    const unmatched: string[] = []

    for (const { path, message } of issues) {
        // 'preferableFood.0' → 'preferableFood'
        const field = path.split('.')[0]

        if (fields.includes(field)) {
            setError(field as Path<T>, { type: 'server', message })
        } else {
            // The form has no such field, so say which one it is about
            unmatched.push(path ? `${path}: ${message}` : message)
        }
    }

    // Every issue landed on a field: FormError shows the "fix the fields" hint itself
    if (issues.length > 0 && unmatched.length === 0) return

    setError(SERVER_ERROR as Path<T>, {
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
