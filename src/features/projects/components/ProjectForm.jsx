import { useState } from 'react'
import useForm from '../../../shared/hooks/useForm'

const getInitialValues = (project) => ({
    title: project?.title ?? "",
    description: project?.description ?? "",
    techStack: Array.isArray(project?.techStack) ? [...project?.techStack] : [],
    repositoryLink: project?.repositoryLink ?? "",
    liveDemoLink: project?.liveDemoLink ?? "",
    visibility: project?.visibility ?? "public"
})

const ProjectFormFields = ({ initialData, onSave, onCancel, error, fieldErrors, loading }) => {
    const [techInput, setTechInput] = useState("")
    const { values, onInputChange, setFieldValue, handleSubmit } = useForm(getInitialValues(initialData), onSave)

    const handleAddTechnology = () => {
        const technology = techInput.trim()

        if (!technology || values.techStack.includes(technology)) return

        setFieldValue("techStack", [...values.techStack, technology])
        setTechInput("")
    }

    const handleTechnologyKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleAddTechnology()
        }
    }

    const handleRemoveTechnology = (technology) => {
        setFieldValue("techStack",
            values.techStack.filter((tech) => tech !== technology)
        )
    }


    return (
        <form onSubmit={handleSubmit}>
            <label >
                Title
                <input
                    type='text'
                    name='title'
                    value={values.title}
                    onChange={onInputChange}
                    required
                />
            </label>
            <label >
                Description
                <textarea
                    name="description"
                    value={values.description}
                    onChange={onInputChange}
                />
            </label>
            <label >
                Technologies
                <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechnologyKeyDown}
                />
            </label>
            <button type='button' onClick={handleAddTechnology} disabled={loading}>
                Add technology
            </button>
            <ul>
                {values.techStack.map((tech) => (
                    <li key={tech}>
                        {tech}
                        <button
                            type='button'
                            onClick={() => handleRemoveTechnology(tech)}
                            disabled={loading}
                            aria-label={`Remove ${tech}`}
                        >Remove
                        </button>
                    </li>
                ))}
            </ul>
            <label >
                Repository Link
                <input
                    name='repositoryLink'
                    type='url'
                    value={values.repositoryLink}
                    onChange={onInputChange}
                />
            </label>
            <label >
                Live Demo Link
                <input
                    name='liveDemoLink'
                    type="url"
                    value={values.liveDemoLink}
                    onChange={onInputChange}
                />
            </label>
            <label>
                Visibility
                <select
                    name="visibility"
                    value={values.visibility}
                    onChange={onInputChange}
                >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                </select>
            </label>
            {error && <p role='alert'>{error}</p>}
            <button type='submit' disabled={loading}>
                {loading ? "Saving..." : initialData ? "Save changes" : "Create project"}
            </button>
            <button type='button' onClick={onCancel} disabled={loading}>
                Cancel
            </button>
        </form>
    )
}

const ProjectForm = (props) => (
    <ProjectFormFields
        key={props.initialData?._id ?? 'new-project'}
        {...props} />
)

export default ProjectForm