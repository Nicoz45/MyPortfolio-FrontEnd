import { useEffect, useState } from "react"
import UserListComponent from "../components/UserListComponent"
import { useAuth } from "../../../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { getAllUsers } from "../services/user.service"

const UserListContainer = () =>{
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const {user, logout} = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        // CleanUp con bandera de cancelacion "isCancelled"
        let isCancelled = false
        const fetchAllUsers = async () => {
            try {
                const data = await getAllUsers()

                if (!Array.isArray(data?.users)) {
                    throw new TypeError("The users API response must contain an array.")
                }
                if(!isCancelled){
                    setUsers(data.users)
                }
                
            } catch (error) {
                if(!isCancelled){
                    setError(error.response?.data?.message
                        ?? error.message
                        ?? "Error fetching users")
                }
            }
            finally{
                if(!isCancelled){
                    setLoading(false)
                }
            }
        }
        fetchAllUsers()

        return () => {
            isCancelled = true
        }
    }, [])

    const handleLogout = () => {
        logout()
        navigate("/login")
    }


    return (
        <>
        <button onClick={handleLogout}>Logout</button>
        {loading && <p>Loading users...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && <UserListComponent users={users}/>}
        <br /><br />
        {user?.role === "admin" && <button onClick={() => navigate("/user/new")}>Create new user</button>}
        </>
    )
}

export default UserListContainer
