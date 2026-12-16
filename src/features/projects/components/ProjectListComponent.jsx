import ProjectCard from './ProjectCard'

const ProjectListComponent = ({ projects = [], onDelete, onUpdate }) => {
    if (projects.length === 0) return <span>No projects found</span>
    return (
        <div>
            {projects.map(project =>
                <ProjectCard
                    key={project._id}
                    project={project}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />)}
        </div>
    )
}

export default ProjectListComponent