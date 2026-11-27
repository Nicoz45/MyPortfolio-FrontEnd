const UserCreateComponent = ({ values, onInputChange, handleSubmit, errors, loading }) => {
    return (
        <div>
            <form className='general-form-user-create' onSubmit={handleSubmit}>
                <div className='user-create-inputs'>
                    <input type="text" placeholder='Username'
                        name='username'
                        value={values?.username}
                        onChange={onInputChange}
                    />
                    <input type="text" placeholder='Email'
                        name='email'
                        value={values?.email}
                        onChange={onInputChange}
                    />
                    <input type="password" placeholder='Password'
                        name='password'
                        value={values?.password}
                        onChange={onInputChange}
                    />
                    <select name="role" value={values?.role} onChange={onInputChange}>
                        <option value="user">User</option>
                        <option value="premium">Premium</option>
                        <option value="mod">Moderator</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                {errors?.length > 0 &&
                    <ul>
                        {errors.map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                }
                {loading
                    ? <button type="submit" disabled>Creating user...</button>
                    : <button type="submit">Create User</button>}
            </form>
        </div>
    )
}

export default UserCreateComponent
