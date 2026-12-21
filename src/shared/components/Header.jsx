import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import useProfile from "../../features/profile/hooks/useProfile"
import { useState } from "react"

const Header = () => {
    const {profile} = useProfile()
    const {logout} = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <header></header>
    )
}

export default Header