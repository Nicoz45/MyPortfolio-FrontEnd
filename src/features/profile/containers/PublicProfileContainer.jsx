import {useNavigate, useParams } from 'react-router-dom'
import usePublicProfile from '../hooks/usePublicProfile'
import ProfileView from '../components/ProfileView'

const PublicProfileContainer = () => {
    const { username } = useParams()
    const { loading, error, profile, notFound, retry } = usePublicProfile(username)
    const navigate = useNavigate()

    const returnToHome = () => {
        navigate("/homePage")
    }

    return (
        <section>
            <h1>Public Profile</h1>
            {loading && <p>Loading Profile...</p>}
            {notFound &&
                <div>
                    <p>This profile does not exist or is not available</p>
                    <button type='button' onClick={returnToHome}>Return to home page</button>
                </div>
            }
            {error && 
                <div>
                    <p role='alert'>{error}</p>
                    <button type='button' onClick={retry}>Retry</button>
                    <button type='button' onClick={returnToHome}>Return to home page</button>
                </div>
            }

            {profile && (
                <div>
                    <ProfileView profile={profile} showPreferences={false}/>
                </div>
            )}

        </section>
    )
}

export default PublicProfileContainer