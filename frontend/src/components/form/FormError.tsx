import type { FieldErrors } from 'react-hook-form'
import { getFormErrorMessage } from '../../lib/formErrors.ts'

interface FormErrorProps {
    errors?: FieldErrors
    message?: string
}

const FormError = ({ errors, message }: FormErrorProps) => {
    const text = message ?? (errors && getFormErrorMessage(errors))

    if (!text) return null

    return (
        <p role="alert" className="text-sm text-red">
            {text}
        </p>
    )
}

export default FormError
