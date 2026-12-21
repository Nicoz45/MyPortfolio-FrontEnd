import { useCallback, useEffect, useState } from 'react'
import { getPublicProfile } from '../services/profile.service'
import { getErrorMessage } from '../../../shared/utils/getErrorMessage'
import axios from 'axios'

const usePublicProfile = (username) => {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [profile, setProfile] = useState(null)
    const [notFound, setNotFound] = useState(false)
    const [retryCount, setRetryCount] = useState(0)

    const retry = useCallback(() => {
        setRetryCount((prev) => prev + 1)
    }, [])

    useEffect(() => {
        if(!username){
            setLoading(false)
            setNotFound(true)
            setProfile(null)
            return
        }
        const controller = new AbortController()
        setLoading(true)
        setProfile(null)
        setError(null)
        setNotFound(false)

        const fetchPublicProfile = async () => {
            try {
                const data = await getPublicProfile(username, controller.signal)
                setProfile(data)
            } catch (error) {
                if(axios.isCancel(error)|| controller.signal.aborted){
                    console.error(error.message)
                    return
                }
                if(error.response?.status === 404){
                    setNotFound(true)
                }else{
                    setError(getErrorMessage(error, "Error getting profile"))
                }
            }finally{
                if(!controller.signal.aborted){
                    setLoading(false)
                }
            }
        }
        fetchPublicProfile()
        
        return () => {
            controller.abort()
        }
    }, [username, retryCount])

    return {
        loading,
        error,
        profile,
        notFound,
        retry
    }
}

export default usePublicProfile