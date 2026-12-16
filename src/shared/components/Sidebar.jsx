import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
    const { user } = useAuth()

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
                <li>Contacto</li>
            </ul>
            <br />
            <br />
            <div>
                <article>
                    {user.avatar}
                    {user.username}
                    <br />
                    <span>
                        {user.role}
                    </span>
                </article>
            </div>
            <div>
                <span></span>
            </div>
        </aside>
    )
}

export default Sidebar