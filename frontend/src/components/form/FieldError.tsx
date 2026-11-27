interface FieldErrorProps {
    id?: string
    message?: string
}

const FieldError = ({ id, message }: FieldErrorProps) =>
    message ? (
        <span id={id} role="alert" className="w-full text-xs text-red">
            {message}
        </span>
    ) : null

export default FieldError
