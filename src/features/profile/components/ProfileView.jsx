import userPng from "../../../assets/img/usuario.png"

const ProfileView = ({ profile, showPreferences = true }) => {

    return (
        <section>
            <div>
                <img
                    src={profile.avatar ? profile.avatar : userPng}
                    alt={`Avatar of ${profile.fullName || profile.username}`}
                    width={120}
                    height={120}
                />
            </div>
            <div>
                <h2>{profile.fullName || profile.username}</h2>
                <span>({profile.username})</span>
            </div>
            <p>{profile.bio}</p>
            <div>
                <p>Website</p>
                {profile.website ? <a href={profile.website} target="_blank" rel="noopener noreferrer">{profile.website}</a> : <span>Not specified</span>}
            </div>
            <div>
                <p>GitHub</p>
                {profile.github ? <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a> : <span>Not specified</span>}
            </div>
            <div>
                <p>LinkedIn</p>
                {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a> : <span>Not specified</span >}
            </div>
            {showPreferences &&
                <div>
                    <p>Preferences</p>
                    <p>Email notifications: {profile.preferences?.emailNotifications ? "Enabled" : "Disabled"}</p>
                    <p>Profile Visibility: {profile.preferences?.profileVisibility === "public" ? "Public" : "Private"}</p>
                </div>
            }
        </section>
    )
}

export default ProfileView