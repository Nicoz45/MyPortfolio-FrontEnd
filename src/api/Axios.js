import axios from "axios";
import ENVIRONMENT from "../config/env.config";
import KEYS from "../constants/storageKeys";

// Creamos una instancia de Axios con la URL base y el tiempo de espera configurados. Además, establecemos los encabezados predeterminados para las solicitudes, incluyendo el tipo de contenido como JSON.
const api = axios.create({
    baseURL: ENVIRONMENT.VITE_API_URL,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json"
    }
})

// Creamos otra instancia de Axios para manejar la actualización del token de acceso. Esta instancia se utilizará específicamente para realizar la solicitud de actualización del token.
const refreshApi = axios.create({
    baseURL: ENVIRONMENT.VITE_API_URL
})

// Configuramos un interceptor de solicitud para agregar el token de acceso a los encabezados de autorización si está presente en el almacenamiento local. Esto asegura que todas las solicitudes realizadas con la instancia de Axios incluyan el token de acceso.
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem(KEYS.accessToken)

        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Configuramos un interceptor de respuesta para manejar los errores de autenticación. Si la respuesta tiene un código de estado 401 (no autorizado), intentamos actualizar el token de acceso utilizando el token de actualización almacenado en el almacenamiento local. Si la actualización es exitosa, se actualizan los tokens en el almacenamiento local y se reintenta la solicitud original con el nuevo token de acceso. Si la actualización falla o no hay un token de actualización disponible, se rechaza la promesa con el error correspondiente.
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        if(error.response?.status !== 401){
            return Promise.reject(error)
        }

        if(error.config._retry){
            return Promise.reject(error)
        }

        error.config._retry = true;
        
        const refreshToken = localStorage.getItem(KEYS.refreshToken)

        if(!refreshToken){
            return Promise.reject(error)
        }

        try {
            const response = await refreshApi.post(`/auth/refresh-token`, {
                refreshToken
            })

            const {accessToken, refreshToken: newRefresToken} = response.data

            localStorage.setItem(KEYS.accessToken, accessToken)
            localStorage.setItem(KEYS.refreshToken, newRefresToken)

            error.config.headers.Authorization = `Bearer ${accessToken}`

            return api(error.config)
        } catch (refreshError) {
            localStorage.removeItem(KEYS.accessToken)
            localStorage.removeItem(KEYS.refreshToken)
            localStorage.removeItem(KEYS.userKey)
            window.location.href = "/login"
            return Promise.reject(refreshError)
        }
    }
)

export default api