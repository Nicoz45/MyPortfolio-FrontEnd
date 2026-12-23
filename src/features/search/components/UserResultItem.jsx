import { Link } from "react-router-dom"
import userPng from "../../../assets/img/usuario.png"

const UserResultItem = ({ user, onSelect }) => {

    return (
        <Link to={`/profiles/${user.username}`} onClick={onSelect}>
            <img src={user.avatar ? user.avatar : userPng}
                alt={`Avatar of ${user?.username}`}
                width={50}
                height={50}
            />
            {user.fullName ? user.fullName : user.username}
        </Link>
    )
}

export default UserResultItem