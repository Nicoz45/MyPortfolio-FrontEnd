import { useContext } from "react"
import ProfileContext from "../context/ProfileContextValue"

const useProfile = () => {
    const context = useContext(ProfileContext)

    if(context === null){
        throw new Error("useProfile must be used within a ProfileProvider")
    }

    return context
}

export default useProfile
