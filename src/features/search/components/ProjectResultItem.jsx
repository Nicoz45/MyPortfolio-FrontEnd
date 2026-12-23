import { Link } from "react-router-dom"

const ProjectResultItem = ({project, onSelect}) => {

    return (
        <Link to={`/projects/${project._id}`} onClick={onSelect}>
            <strong>{project.title}</strong>
            <span>{project.owner?.username}</span>
        </Link>
    )
}

export default ProjectResultItem