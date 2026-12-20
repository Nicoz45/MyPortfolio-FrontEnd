
const SearchBar = ({ value, onChange, placeholder = "Search... " }) => {
    return (
        <div>
            <input type="search" 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    )
}

export default SearchBar