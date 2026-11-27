import { useState } from 'react'
import ProjectListComponent from '../components/ProjectListComponent'
import ProjectForm from '../components/ProjectForm'
import useMyProjects from '../Hooks/useMyProjects'

const ProjectsContainer = () => {
    const [modalState, setModalState] = useState(null)
    const [projectToDelete, setProjectToDelete] = useState(null)
    const [isSaving, setIsSaving] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const { myProjects, loading, loadError, actionError, fieldErrors, handleCreateProject, handleUpdateProject, handleDeleteProject, clearActionError } = useMyProjects()

    const openCreateModal = () => {
        clearActionError()
        setModalState({ mode: "create", project: null })
    }

    const openUpdateModal = (project) => {
        clearActionError()
        setModalState({ mode: "edit", project })
    }

    const closeModal = () => {
        if (isSaving) return
        clearActionError()
        setModalState(null)
    }

    const handleSave = async (project_data) => {
        if (!modalState) return
        setIsSaving(true)
        try {
            const saved = modalState.mode === "create"
                ? await handleCreateProject(project_data)
                : await handleUpdateProject(modalState.project._id, project_data)

            if (saved) setModalState(null)
        } finally {
            setIsSaving(false)
        }
    }

    const requestDelete = (project) => {
        clearActionError()
        setProjectToDelete(project)
    }

    const cancelDelete = () => {
        if (isDeleting) return
        clearActionError()
        setProjectToDelete(null)
    }

    const handleDelete = async () => {
        if (!projectToDelete) return
        setIsDeleting(true)
        try {
            const deleted = await handleDeleteProject(projectToDelete._id)
            if (deleted) setProjectToDelete(null)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <section>
            <h1>My Projects</h1>

            {loading && <p>Loading projects...</p>}
            {loadError && <p role='alert' className="error">{loadError}</p>}

            {!loading && !loadError && (
                <>
                    <button type="button" onClick={openCreateModal}>Create Project</button>
                    <ProjectListComponent
                        projects={myProjects}
                        onDelete={requestDelete}
                        onUpdate={openUpdateModal}
                    />
                </>
            )}

            {modalState && (
                <div role="dialog" aria-modal="true" aria-labelledby='edit-or-create-form'>
                    <h2 id='edit-or-create-form'>
                        {modalState.mode === 'create' ? 'Create Project' : 'Edit Project'}
                    </h2>
                    <ProjectForm
                        initialData={modalState.project}
                        onSave={handleSave}
                        onCancel={closeModal}
                        error={actionError}
                        fieldErrors={fieldErrors}
                        loading={isSaving}
                    />
                </div>
            )}

            {projectToDelete && (
                <div role='alertdialog' aria-modal="true" aria-labelledby='delete-project'>
                    <h2 id='delete-project'>Delete Project</h2>
                    <p>Are you sure you want to delete {projectToDelete.title}</p>
                    {actionError && <p>{actionError}</p>}
                    <button type='button' onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                    <button type='button' onClick={cancelDelete} disabled={isDeleting}>Cancel</button>
                </div>
            )}
        </section>
    )
}

export default ProjectsContainer