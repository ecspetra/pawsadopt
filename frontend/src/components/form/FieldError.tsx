const FieldError = ({ message }: { message?: string }) =>
    message ? (
        <span role="alert" className="w-full text-xs text-red">
            {message}
        </span>
    ) : null

export default FieldError
