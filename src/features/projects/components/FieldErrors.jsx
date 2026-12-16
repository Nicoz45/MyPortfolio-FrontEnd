
const FieldErrors = ({id, errorMessages = []}) => {
    return (
        <div id={id}>
            {Array.isArray(errorMessages) && errorMessages.length > 0 && (
                <ul role="alert">
                    {errorMessages.map((error, index) => (
                        <li key={index} >{error}</li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default FieldErrors