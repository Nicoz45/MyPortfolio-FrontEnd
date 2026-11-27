import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createUser } from '../services/user.service'
import UserCreateComponent from '../components/UserCreateComponent'
import useForm from '../../../shared/hooks/useForm'

const initialFormState = {
    username: "",
    email: "",
    password: "",
    role: "user"
}

const normalizeErrors = (error) => {
    const errors = error.response?.data?.errors || error.response?.data?.message || error.message || "Error creating user"

    return (Array.isArray(errors) ? errors : [errors]).map(err => typeof err === "string" ? err : err.message || JSON.stringify(err))
}

const UserCreateContainer = () => {
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState([])
    const navigate = useNavigate()


    const handleCreate = async (userData) => {
        setLoading(true)
        setErrors([])
        try {
            await createUser(userData)
            navigate("/users")
        } catch (error) {
            setErrors(normalizeErrors(error))
        } finally {
            setLoading(false)
        }
    }

    const { values, onInputChange, handleSubmit } = useForm(initialFormState, handleCreate)


    return (
        <UserCreateComponent values={values} onInputChange={onInputChange} handleSubmit={handleSubmit} errors={errors} loading={loading} />
    )
}

export default UserCreateContainer