import { useState } from 'react'
import useForm from '../../../shared/hooks/useForm'
import FieldErrors from './FieldErrors'

const getInitialValues = (project) => ({
    title: project?.title ?? "",
    description: project?.description ?? "",
    techStack: Array.isArray(project?.techStack) ? [...project?.techStack] : [],
    repositoryLink: project?.repositoryLink ?? "",
    liveDemoLink: project?.liveDemoLink ?? "",
    visibility: project?.visibility ?? "public"
})

const ProjectFormFields = ({ initialData, onSave, onCancel, error, fieldErrors = {}, loading }) => {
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
        <form onSubmit={handleSubmit} noValidate>
            <div>
                <label >
                    Title
                    <input
                        type='text'
                        name='title'
                        value={values.title}
                        onChange={onInputChange}
                        required
                        aria-invalid={fieldErrors.title ? "true" : "false"}
                        aria-describedby="title-errors"
                        minLength={3}
                        maxLength={100}
                    />
                </label>
                <FieldErrors id="title-errors" errorMessages={fieldErrors.title} />
            </div>
            <div>
            <label >
                Description
                <textarea
                    name="description"
                    value={values.description}
                    onChange={onInputChange}
                    aria-invalid={fieldErrors.description ? "true" : "false"}
                    aria-describedby="description-errors"
                />
            </label>
            <FieldErrors id="description-errors" errorMessages={fieldErrors.description} />
            </div>
            <div>
            <label >
                Technologies
                <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechnologyKeyDown}
                    aria-invalid={fieldErrors.techStack ? "true" : "false"}
                    aria-describedby="techStack-errors"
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
            <FieldErrors id="techStack-errors" errorMessages={fieldErrors.techStack} />
            </div>
            <div>
            <label >
                Repository Link
                <input
                    name='repositoryLink'
                    type='url'
                    value={values.repositoryLink}
                    onChange={onInputChange}
                    aria-invalid={fieldErrors.repositoryLink ? "true" : "false"}
                    aria-describedby="repositoryLink-errors"
                />
            </label>
            <FieldErrors id="repositoryLink-errors" errorMessages={fieldErrors.repositoryLink} />
            </div>
            <div>
            <label >
                Live Demo Link
                <input
                    name='liveDemoLink'
                    type="url"
                    value={values.liveDemoLink}
                    onChange={onInputChange}
                    aria-invalid={fieldErrors.liveDemoLink ? "true" : "false"}
                    aria-describedby="liveDemoLink-errors"
                />
            </label>
                <FieldErrors id="liveDemoLink-errors" errorMessages={fieldErrors.liveDemoLink} />
            </div>
            <div>
            <label>
                Visibility
                <select
                    name="visibility"
                    value={values.visibility}
                    onChange={onInputChange}
                    aria-invalid={fieldErrors.visibility ? "true" : "false"}
                    aria-describedby="visibility-errors"
                >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                </select>
            </label>
                <FieldErrors id="visibility-errors" errorMessages={fieldErrors.visibility}/>
            </div>
            {error && Object.keys(fieldErrors).length === 0 && <p role='alert'>{error}</p>}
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