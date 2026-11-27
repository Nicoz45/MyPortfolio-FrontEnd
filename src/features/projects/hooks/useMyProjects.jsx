import { useCallback, useEffect, useState } from 'react'
import { createProject, deleteProject, getMyProjects, updateProject } from '../services/projects.service'
import { getErrorFieldMessage, getErrorMessage } from '../../../shared/utils/getErrorMessage'

const useMyProjects = () => {
    const [myProjects, setMyProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState(null)
    const [actionError, setActionError] = useState(null)
    const [fieldErrors, setFieldErrors] = useState({})

    useEffect(() => {
        let isCancelled = false
        const fetchMyProjects = async () => {
            try {
                const projects = await getMyProjects()

                if (!Array.isArray(projects)) {
                    throw new TypeError("The response is not an array")
                }

                if (!isCancelled) {
                    setMyProjects(projects)
                }

            } catch (error) {
                if (!isCancelled) {
                    setLoadError(getErrorMessage(error, "Error fetching projects"))
                }
            }
            finally {
                if (!isCancelled) {
                    setLoading(false)
                }
            }
        }
        fetchMyProjects()
    }, [])

    const clearActionError = useCallback(() => {
        setActionError(null)
        setFieldErrors({})
    }, [])

    const handleCreateProject = async (project_data) => {
        setActionError(null)
        setFieldErrors({})
        try {
            const projectCreated = await createProject(project_data)
            setMyProjects(prevProjects => [...prevProjects, projectCreated])
            return true
        } catch (error) {
            setActionError(getErrorMessage(error, "Error creating project"))
            setFieldErrors(getErrorFieldMessage(error))
            return false
        }
    }

    const handleUpdateProject = async (project_id, update_data) => {
        setActionError(null)
        setFieldErrors({})
        try {
            const projectUpdated = await updateProject(project_id, update_data)
            setMyProjects(prevProjects => prevProjects.map(project => project._id === project_id ? projectUpdated : project))
            return true
        } catch (error) {
            setActionError(getErrorMessage(error, "Error updating project"))
            setFieldErrors(getErrorFieldMessage(error))
            return false
        }
    }

    const handleDeleteProject = async (project_id) => {
        setActionError(null)
        setFieldErrors({})
        try {
            await deleteProject(project_id)
            setMyProjects(prevProjects => prevProjects.filter(project => project._id !== project_id))
            return true
        } catch (error) {
            setActionError(getErrorMessage(error, "Error deleting project"))
            return false
        }
    }

    return {
        myProjects,
        loading,
        loadError,
        actionError,
        fieldErrors,
        handleCreateProject,
        handleUpdateProject,
        handleDeleteProject,
        clearActionError
    }
}

export default useMyProjects