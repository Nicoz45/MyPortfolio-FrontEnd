import axios from "axios";
import ENVIRONMENT from "../../../config/env.config";
import api from "../../../api/Axios";

export const createUser = async (userData) => {
    try {
        const res_http = await api.post("/api/users", userData)
        return res_http.data
    }
    catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const getAllUsers = async () => {
    try {
        const res_http = await api.get("/api/users")
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const getUserById = async (user_id) => {
    try {
        const res_http = await api.get(`/api/users/${user_id}`)
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const getUserByEmail = async (email) => {
    try {
        const res_http = await api.get(`/api/users/email/${email}`)
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const updateUser = async (user_id, update_user) => {
    try {
        const res_http = await api.put(`/api/users/${user_id}`, update_user)
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const deleteUser = async (user_id) => {
    try {
        const res_http = await api.delete(`/api/users/${user_id}`)
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const getUserByUsername = async (username) => {
    try {
        const res_http = await api.get(`/api/users/username/${username}`)
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}

export const searchPublicUsers = async ({query, limit = 10}) => {
    try {
        const res_http = await api.get("/api/users/search", {params: {query, limit}})
        return res_http.data
    } catch (error) {
        console.error(error.response?.data || error.message)
        throw error
    }
}