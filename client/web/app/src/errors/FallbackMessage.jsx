

export default function fallback_message({ error }) {
    return (
        <div role='alert'>
            <p>{error.name}</p>
            <pre>{error.message}</pre>
        </div>
    )
}