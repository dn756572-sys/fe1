import React, { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import './SearchBar.css'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  // Mock search suggestions
  const mockSuggestions = [
    'Computer Science',
    'Mathematics',
    'Physics Textbook',
    'Chemistry Lab Manual',
    'Engineering Books',
    'Business Administration'
  ]

  useEffect(() => {
    if (query.length > 2) {
      const filtered = mockSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }, [query])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/books?search=${encodeURIComponent(query)}`)
      setQuery('')
      setIsFocused(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    navigate(`/books?search=${encodeURIComponent(suggestion)}`)
    setQuery('')
    setIsFocused(false)
  }

  const clearSearch = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-bar__form">
        <div className="search-bar__input-wrapper">
          <Search size={20} className="search-bar__icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search for textbooks, courses..."
            className="search-bar__input"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="search-bar__clear"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </form>

      {isFocused && suggestions.length > 0 && (
        <div className="search-bar__suggestions">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="search-bar__suggestion"
            >
              <Search size={16} />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar