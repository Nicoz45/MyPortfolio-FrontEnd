import ProjectResultItem from "./ProjectResultItem"
import UserResultItem from "./UserResultItem"

const SearchResults = ({ projects, users, loading, error, onSelectOption }) => {
    const hasProjects = projects.length > 0
    const hasUsers = users.length > 0
    const noResults = !loading && !error && !hasProjects && !hasUsers

    return (
        <div className="results">
            {loading && <span role="status">Searching...</span>}
            {error && <span role="status">{error}</span>}
            {noResults && <span role="status">No results found</span>}
            {hasProjects &&
                <div className="project-results">
                        <h3>Projects</h3>
                    <ul>
                        {projects.map((project) => (
                            <li key={project._id} >
                                <ProjectResultItem
                                    project={project}
                                    onSelect={onSelectOption}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            }
            {hasUsers && 
                <div className="user-results">
                    <h3>Users</h3>
                    <ul>
                        {users.map((user) => (
                            <li key={user._id}>
                                <UserResultItem
                                    user={user}
                                    onSelect={onSelectOption}
                                />
                            </li>
                        ))}
                    </ul>
            </div>
            }
        </div>
    )
}

export default SearchResults