import Banner from "../components/general/Banner"

export default function FormFieldError({message}) {
    return (
        <>
            {Array.isArray(message) ? (
                <>
                    {message.map((error, index) => (
                        <Banner key={index} type="error">
                            {error}
                        </Banner>
                    ))}
                </>
            ) : (
                <Banner type="error">{message}</Banner>
            )}
        </>
    )
}