import { useState } from 'react'
import useForm from '../../shared/hooks/useForm'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'


const initialFormState = {
    emailOrUsername: "",
    password: ""
}

function LoginForm() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const navigate = useNavigate()
    const { login } = useAuth()


    const handleLogin = async (credentials) => {
        setLoading(true)
        setError(null)
        try {
            await login(credentials)
            navigate("/homePage")
        } catch (error) {
            setError(error.message || "Error al iniciar sesion")
        }
        finally {
            setLoading(false)
        }
    }

    const { values, onInputChange, handleSubmit } = useForm(initialFormState, handleLogin)

    return (
        <div>
            <form className='general-form-login-container' onSubmit={handleSubmit} >
                <div className='form-inputs'>
                    <input type="text"
                        name="emailOrUsername"
                        value={values.emailOrUsername}
                        placeholder='Email or Username'
                        onChange={onInputChange}
                    />
                    <input type="password"
                        name='password'
                        value={values.password}
                        placeholder='Password'
                        onChange={onInputChange}
                    />
                </div>
                { error && <span className="error-message">{error}</span>}
                {loading
                    ? <button type="submit" disabled>Login...</button>
                    : <button type="submit">Login</button>}
            </form>
        </div>
    )
}

export default LoginForm