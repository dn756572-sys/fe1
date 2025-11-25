import React from 'react'

const BookImage = ({ src, alt, className = '' }) => {
  const handleImageError = (e) => {
    // Fallback to base64 placeholder if file not found
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik04MCAxMjBIMTIwVjE2MEg4MFYxMjBaIiBmaWxsPSIjOEREQ0RGIi8+CjxwYXRoIGQ9Ik02MCA2MEgxNDBWODBINjBWNjBaIiBmaWxsPSIjOEREQ0RGIi8+CjxwYXRoIGQ9Ik00MCAyMjBIMTYwVjI0MEg0MFYyMjBaIiBmaWxsPSIjOEREQ0RGIi8+Cjwvc3ZnPgo='
  }

  return (
    <img 
      src={src || '/assets/images/placeholder-book.jpg'} 
      alt={alt}
      className={`book-image ${className}`}
      onError={handleImageError}
    />
  )
}

export default BookImage