import api from "../../api/Axios"


export const loginService = async ({ emailOrUsername, password }) => {
    try {
        const response = await api.post("/auth/login", {
            emailOrUsername,
            password
        })

        const { accessToken, refreshToken, user } = response.data
        return {
            user,
            accessToken,
            refreshToken,
        }
    } catch (error) {
        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "Error al iniciar sesion";
        throw new Error(message);
    }
}