import { useEffect, useRef, useState } from "react"
import useSearch from "../hooks/useSearch"
import SearchBar from "../../../shared/components/SearchBar"
import SearchResults from "../components/SearchResults"

const SearchContainer = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const containerRef = useRef(null)
    const { query, setQuery, loading, error, users, projects } = useSearch()

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false)
            }
        }

        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener("mousedown", handleClickOutside)
        }

    }, [])

    const hasMinChars = query.trim().length >= 2
    const shouldShowDropDown = isOpen && hasMinChars

    const handleInputChange = (value) => {
        setQuery(value)
        setIsOpen(true)
    }

    const handleSelect = () => {
        setQuery("")
        setIsOpen(false)
    }

    const handleFocus = () => {
        setIsFocused(true)
    }

    const handleBlur = () => {
        setIsFocused(false)
    }

    return (
        <div ref={containerRef}>
            <SearchBar
                value={query}
                onChange={handleInputChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
            />
            {shouldShowDropDown &&
                <SearchResults
                    loading={loading}
                    error={error}
                    users={users}
                    projects={projects}
                    onSelectOption={handleSelect}
                />
            }
        </div>
    )
}

export default SearchContainer