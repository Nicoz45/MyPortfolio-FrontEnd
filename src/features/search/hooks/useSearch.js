import { useEffect, useState } from "react"
import { searchPublicProjects } from "../../projects/services/projects.service"
import { searchPublicUsers } from "../../users/services/user.service"


const useSearch = () => {
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [users, setUsers] = useState([])
    const [projects, setProjects] = useState([])

    useEffect(() => {
        const term = query.trim()
        const controller = new AbortController()

        if (term.length < 2) {
            setUsers([])
            setProjects([])
            setLoading(false)
            setError(null)
            return
        } else {
            setLoading(true)
            setError(null)
        }

        const timeoutId = setTimeout(async () => {
            setLoading(true)
            setError(null)

            try {
                const [projectResult, userResult] = await Promise.allSettled([
                    searchPublicProjects({query: term, limit: 5, signal: controller.signal}),
                    searchPublicUsers({query: term, limit: 5, signal: controller.signal})
                ])

                if(controller.signal.aborted) return

                setProjects(
                    projectResult.status === "fulfilled" ? projectResult.value 
                    : []
                )
                setUsers(
                    userResult.status === "fulfilled" ? userResult.value 
                    : []
                )

                if(projectResult.status === "rejected" && 
                    userResult.status === "rejected"){
                        setError("Error searching results")
                    }

            } finally {
                if(!controller.signal.aborted) setLoading(false)
            }

        }, 300)

        return() => {
            clearTimeout(timeoutId)
            controller.abort()
        }

    }, [query])

    return (
        {
            query,
            setQuery,
            loading,
            error,
            users,
            projects
        }
    )
}

export default useSearch