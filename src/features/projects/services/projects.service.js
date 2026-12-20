import api from "../../../api/Axios"

export const createProject = async (project_data) => {
    const { data } = await api.post("/projects", project_data)
    return data.project
}

export const getMyProjects = async () => {
    const { data } = await api.get("/projects/mine")
    return data.projects
}

export const updateProject = async (project_id, update_data) => {
    const { data } = await api.put(`/projects/${project_id}`, update_data)
    return data.project
}

export const deleteProject = async (project_id) => {
    await api.delete(`/projects/${project_id}`)
}

export const searchPublicProjects = async ({ query, limit = 10, signal}) => {
    const { data } = await api.get("/projects/search", {params: {query, limit}, signal})
    return data.projects
}