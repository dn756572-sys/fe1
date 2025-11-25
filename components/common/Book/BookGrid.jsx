import React from 'react'
import BookCard from './BookCard'
import BookListItem from './BookListItem'
import './BookGrid.css'

const BookGrid = ({ books, viewMode = 'grid' }) => {
  if (!books || books.length === 0) {
    return null
  }

  if (viewMode === 'list') {
    return (
      <div className="book-list">
        {books.map(book => (
          <BookListItem key={book.id} book={book} />
        ))}
      </div>
    )
  }

  return (
    <div className="book-grid">
      {books.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid