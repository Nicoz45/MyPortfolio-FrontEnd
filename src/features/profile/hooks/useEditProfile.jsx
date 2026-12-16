import { useCallback, useState } from 'react'
import { useProfile } from '../context/ProfileContext'
import { getErrorFieldMessage, getErrorMessage } from '../../../shared/utils/getErrorMessage'

const useEditProfile = () => {
    const [actionError, setActionError] = useState(null)
    const [fieldErrors, setFieldErrors] = useState({})
    const {updateProfile} = useProfile()

    const clearErrors = useCallback(() => {
        setActionError(null)
        setFieldErrors({})
    }, [])

    const handleSaving = async (update_data) => {
        setActionError(null)
        setFieldErrors({})
        try {
            await updateProfile(update_data)
            return true
        } catch (error) {
            setActionError(getErrorMessage(error, "Error updating profile"))
            setFieldErrors(getErrorFieldMessage(error))
            return false
        }
    } 

    return {
        actionError,
        fieldErrors,
        clearErrors,
        handleSaving
    }
}

export default useEditProfile