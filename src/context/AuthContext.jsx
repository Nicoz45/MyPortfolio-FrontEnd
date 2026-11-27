import {createContext, useContext, useState } from "react";
import KEYS from "../constants/storageKeys";
import {loginService} from "../features/auth/auth.service";

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem(KEYS.userKey)
        return saved ? JSON.parse(saved) : null
    })

    const login = async (credentials) => {
        const data = await loginService(credentials)
        localStorage.setItem(KEYS.accessToken, data.accessToken)
        localStorage.setItem(KEYS.refreshToken, data.refreshToken)
        localStorage.setItem(KEYS.userKey, JSON.stringify(data.user))
        setUser(data.user)
    }

    const logout = () => {
        localStorage.removeItem(KEYS.accessToken)
        localStorage.removeItem(KEYS.refreshToken)
        localStorage.removeItem(KEYS.userKey)
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)