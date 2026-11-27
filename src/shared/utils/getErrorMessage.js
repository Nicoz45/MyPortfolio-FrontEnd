export const getErrorMessage = (error, fallBack) => {
    return error.response?.data?.message ?? error.message ?? fallBack
    
}

export const getErrorFieldMessage = (error) => {
    const errorsMessage = error.response?.data?.errors ?? []
    const objectErrors = errorsMessage.reduce( (acc, detail) => {
        const field = detail.field.split('.')[0]
        if(!acc[field]){
            acc[field] = []
        }

        acc[field].push(detail.message)

        return acc
    }, {})
    return objectErrors
}

