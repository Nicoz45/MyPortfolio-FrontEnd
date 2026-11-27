

const ProjectCard = ({project, onDelete, onUpdate}) => {
    const visibilityLabels = {
        public: "Public",
        private: "Private"
    }
    const visibility = visibilityLabels[project.visibility?.toLowerCase()] ?? "Unspecified"

    return (
        <article>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <ul>
                {project.techStack && project.techStack.length > 0 ? project.techStack.map((tech, index) => <li key={index}>{tech}</li>) : <li><span>No technologies listed</span></li>}
            </ul>
            {project.repositoryLink ? <a target="_blank" rel="noopener noreferrer" href={project.repositoryLink} >Repository</a> : <span>No repository Link</span>}
            {project.liveDemoLink ? <a target="_blank" rel="noopener noreferrer" href={project.liveDemoLink} >Demo</a> : <span>No live Link</span>}
            <button onClick={() => {onDelete(project)}}>Delete</button>
            <button onClick={() => {onUpdate(project)}}>Update</button>
            <span>{visibility}</span>
        </article>
    )
}

export default ProjectCard