import { useState } from "react"

const useForm = (initialFormState, onSubmit) => {
    const [values, setValues] = useState(initialFormState)

    // onInputChange, gestiona el evento de cambio de los inputs del formulario, actualiza el estado del formulario con los valores ingresados por el usuario
    const onInputChange = (e) => {
        const { name, value } = e.target
        setValues((currentValues) => ({
            ...currentValues,
            [name]: value
        }))
    }

    const setFieldValue = (name, value) => {
        setValues((currentValues) => ({
            ...currentValues,
            [name]: value
        }))
    }

    // handleSubmit, gestiona el evento de envio del formulario, prevenimos el comportamiento por defecto del formulario y llamamos a la funcion onsubmit que captura los valores del formulario y los envia al backend
    const handleSubmit = (e) => {
        e.preventDefault()
        return onSubmit(values)
    }

    // reseteamos el formulario a su estado inicial, para limpiar los campos del formulario
    const resetForm = () => {
        setValues(initialFormState)
    }

    return {
        values,
        onInputChange,
        setFieldValue,
        handleSubmit,
        resetForm
    }
}

export default useForm