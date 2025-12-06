export default function fallback_message({ error }) {
    console.log(error);
    return (
        <div role='alert'>
            <p>{error.name}</p>
            <pre>{error.message}</pre>
        </div>
    )
}