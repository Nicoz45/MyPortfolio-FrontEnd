import { useState } from 'react'
import { useProfile } from '../context/ProfileContext'
import useEditProfile from '../hooks/useEditProfile'
import ProfileView from '../components/ProfileView'
import GenericModal from '../../../shared/components/GenericModal'
import ProfileForm from '../components/ProfileForm'

const ProfileContainer = () => {
    const { profile, refreshProfile, loading, loadError } = useProfile()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const { actionError, fieldErrors, clearErrors, handleSaving } = useEditProfile()

    const openModal = () => {
        clearErrors()
        setIsModalOpen(true)
    }

    const closeModal = () => {
        if (isSaving) return
        clearErrors()
        setIsModalOpen(false)
    }

    const handleSave = async (update_data) => {
        setIsSaving(true)
        try {
            const saved = await handleSaving(update_data)

            if(saved) setIsModalOpen(false)
        } finally{
            setIsSaving(false)
        }
    }

    return (
        <section>
            {loading && <p>Loading profile...</p>}
            {loadError &&
                <div>
                    <p role='alert' className='error'>{loadError}</p>
                    <button type='button' onClick={refreshProfile}>Refresh</button>
                </div>}

            {!loading && !loadError && (
                <>
                    <ProfileView profile={profile} />
                    <button type='button' onClick={openModal}>Edit profile</button>
                </>
            )}

            {isModalOpen && (
                <GenericModal
                    title="Edit profile"
                    role='dialog'
                    onClose={closeModal}
                    children={
                        <ProfileForm
                            initialData={profile}
                            onSave={handleSave}
                            onCancel={closeModal}
                            error={actionError}
                            fieldErrors={fieldErrors}
                            loading={isSaving}
                        />
                    }
                />
            )}
        </section>
    )
}

export default ProfileContainer