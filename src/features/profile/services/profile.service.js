import api from "../../../api/Axios"

export const getMyProfile = async () => {
    const { data } = await api.get("/api/users/me")
    return data.myProfile
}

export const updateMyProfile = async (update_data) => {
    const { data } = await api.put("/api/users/me", update_data)
    return data.myProfile
}