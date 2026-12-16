import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { getMyProfile, updateMyProfile } from "../services/profile.service";
import { getErrorMessage } from "../../../shared/utils/getErrorMessage";



const ProfileContext = createContext(null)

export const ProfileProvider = ({ children }) => {
    const { user } = useAuth()

    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(Boolean(user)) // si hay un usuario, se asume que se está cargando su perfil, es true, de lo contrario, no hay perfil que cargar, es false
    const [loadError, setLoadError] = useState(null)

    useEffect(() => {
        let isCancelled = false
        if(!user) return
        const fetchProfile = async () => {
            try {
                const profileFound = await getMyProfile()

                if(!isCancelled){
                    setProfile(profileFound)
                }
            } catch (error) {
                if(!isCancelled){
                    setLoadError(getErrorMessage(error, "error fetching profile"))
                }
            }
            finally{
                if(!isCancelled){
                    setLoading(false)
                }
            }
        }
        fetchProfile()

        return () => {
            isCancelled = true
        }
    }, [user?._id])

    const refreshProfile = useCallback( async () => {
        setLoading(true)
        setLoadError(null)
        try {
            const reloadedProfile = await getMyProfile()
            setProfile(reloadedProfile)
        } catch (error) {
            setLoadError(getErrorMessage(error, "Error fetching profile"))
        }
        finally{
            setLoading(false)
        }
    }, [])
    
    const updateProfile = useCallback(async (update_data) => {
        const profileUpdated = await updateMyProfile(update_data)
        setProfile(profileUpdated)
        return profileUpdated
    }, [])

    return (
        <ProfileContext.Provider 
            value={{profile, loading, loadError, refreshProfile, updateProfile}}
        >
            {children}
        </ProfileContext.Provider>
    )                                       
} 

export const useProfile = () => {
    const context = useContext(ProfileContext)

    if(context === null){
        throw new Error("useProfile must be used within a ProfileProvider")
    }

    return context
}