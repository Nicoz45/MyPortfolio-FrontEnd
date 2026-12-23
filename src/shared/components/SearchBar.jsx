
const SearchBar = ({ value, onChange, placeholder = "Search...", onFocus, onBlur }) => {
    return (
        <div>
            <input type="search" 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label="search"
                onFocus={onFocus}
                onBlur={onBlur}
            />
        </div>
    )
}

export default SearchBar