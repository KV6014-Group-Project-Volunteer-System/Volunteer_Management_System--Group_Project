export default function FormFieldError({message}) {
    console.log("FormFieldError: ", message)
    return (
        <>
            {Array.isArray(message) ? (
                <>
                    {message.map((error, index) => (
                        <li key={index} className="error-message">
                            {error}
                        </li>
                    ))}
                </>
            ) : (
                <li className="error-message">{message}</li>
            )}
        </>
    )
}