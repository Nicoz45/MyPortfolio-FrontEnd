import UserCard from './UserCard'

const UserListComponent = ({ users = [] }) => {
    if(users.length === 0) return <p>No users Found</p>
    return (
        <div>
            {users.map(user => <UserCard key={user._id} user={user} />)}
        </div>
    )
}

export default UserListComponent