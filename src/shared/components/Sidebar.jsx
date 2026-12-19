import {NavLink, useNavigate } from 'react-router-dom'
import { useProfile } from '../../features/profile/context/ProfileContext'
import userPng from "../../assets/img/usuario.png"
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
    const { profile } = useProfile()
    const {logout, user} = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <aside>
            <div className='logo'>
                <h1>MyPortfolio</h1>
                <span>Collection</span>
            </div>
            <hr />
            <ul>
                <li>Home</li>
                <li><NavLink to="/myProjects">My Projects</NavLink></li>
                <li><NavLink to="/myProfile">My Profile</NavLink></li>
                <li>Fauvorites</li>
                <li>Contact</li>
                {user?.role === "admin" && <li><NavLink to={"/users"}>Users</NavLink></li>}
            </ul>
            <br />
            <br />
            <div>
                <article>
                    <img src={profile?.avatar ? profile?.avatar : userPng}
                        alt={`Avatar of ${profile?.username}`}
                        width={50}
                        height={50}
                    />
                    {profile?.username}
                    <br />
                    <span>
                        {profile?.role}
                    </span>
                </article>
            </div>
            <div>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </aside>
    )
}

export default Sidebar