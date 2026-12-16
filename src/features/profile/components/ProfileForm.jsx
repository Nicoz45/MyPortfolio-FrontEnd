import useForm from '../../../shared/hooks/useForm'
import FieldErrors from '../../projects/components/FieldErrors'

const getInitialValues = (profile) => {
    const preferences = profile.preferences ?? {}

    return ({
        fullName: profile.fullName ?? "",
        bio: profile.bio ?? "",
        avatar: profile.avatar ?? "",
        website: profile.website ?? "",
        github: profile.github ?? "",
        linkedin: profile.linkedin ?? "",
        emailNotifications: preferences.emailNotifications ?? true,
        profileVisibility: preferences.profileVisibility ?? "public"
    })
}

const getProfileUpdated = (values) => {
    const {
        emailNotifications,
        profileVisibility,
        ...profile
    } = values

    return ({
        ...profile,
        preferences: {
            emailNotifications,
            profileVisibility
        }
    })
}

const ProfileForm = ({ initialData, onSave, onCancel, error, fieldErrors = {}, loading }) => {
    const handleSave = (values) => onSave(getProfileUpdated(values))
    const { values, onInputChange, handleSubmit } = useForm(getInitialValues(initialData), handleSave)
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>
                    Avatar
                    <input type="url"
                        name='avatar'
                        value={values.avatar}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.avatar ? "true" : "false"}
                        aria-describedby='avatar-errors'
                    />
                </label>
                <FieldErrors id="avatar-errors" errorMessages={fieldErrors.avatar} />
            </div>
            <div>
                <label>
                    Full name
                    <input type="text"
                        name='fullName'
                        value={values.fullName}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.fullName ? "true" : "false"}
                        aria-describedby='fullName-errors'
                        minLength={2}
                        maxLength={100}
                    />
                </label>
                <FieldErrors id="fullName-errors" errorMessages={fieldErrors.fullName} />
            </div>
            <div>
                <label>
                    Bio
                    <textarea name="bio"
                        value={values.bio}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.bio ? "true" : "false"}
                        aria-describedby='biography-errors'
                    />
                </label>
                <FieldErrors id="biography-errors" errorMessages={fieldErrors.bio} />
            </div>
            <div>
                <label>
                    Website
                    <input type="url"
                        name='website'
                        value={values.website}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.website ? "true" : "false"}
                        aria-describedby='website-errors'
                    />
                </label>
                <FieldErrors id="website-errors" errorMessages={fieldErrors.website} />
            </div>
            <div>
                <label>
                    Github
                    <input type="url"
                        name='github'
                        value={values.github}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.github ? "true" : "false"}
                        aria-describedby='github-errors'
                    />
                </label>
                <FieldErrors id="github-errors" errorMessages={fieldErrors.github} />
            </div>
            <div>
                <label>
                    LinkedIn
                    <input type="url"
                        name='linkedin'
                        value={values.linkedin}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.linkedin ? "true" : "false"}
                        aria-describedby='linkedin-errors'
                    />
                </label>
                <FieldErrors id="linkedin-errors" errorMessages={fieldErrors.linkedin} />
            </div>
            <div>
                <h3>Preferences</h3>
                <label>
                    Email Notifications
                    <input type="checkbox"
                        name='emailNotifications'
                        checked={values.emailNotifications}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.preferences ? "true" : "false"}
                        aria-describedby='preferences-errors'
                    />
                </label>
                <label>
                    Profile Visibility
                    <select name="profileVisibility"
                        value={values.profileVisibility}
                        onChange={onInputChange}
                        aria-invalid={fieldErrors.preferences ? "true" : "false"}
                        aria-describedby='preferences-errors'
                    >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                    </select>
                </label>
                <FieldErrors id="preferences-errors" errorMessages={fieldErrors.preferences} />
            </div>
            {error && Object.keys(fieldErrors).length === 0 && <p role='alert'>{error}</p>}
            <button type='submit' disabled={loading} >
                {loading ? "Saving..." : "Save"}
            </button>
            <button type='button' onClick={onCancel} disabled={loading}>
                Cancel
            </button>
        </form>
    )
}

export default ProfileForm