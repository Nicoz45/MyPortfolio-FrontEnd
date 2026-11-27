import React from 'react'

const UserCard = ({ user }) => {

    return (
        <article>
            <h3>{user.username}</h3>
            <hr />
            <p>Email: {user.email}</p>
            <hr />
            <span>Role: {user.role}</span>
            <hr />
            <span>Verified Email: {user.verified_email ? "Verified" : "Unverified"}</span>
            <hr />
            <span>Created at: {new Date(user.created_at).toLocaleDateString()}</span>
        </article>
    )
}

export default UserCard