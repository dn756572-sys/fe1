import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import './BookListItem.css'

const BookListItem = ({ book }) => {
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    // TODO: Add to cart functionality
    console.log('Add to cart:', book)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < Math.floor(rating) ? "#fbbf24" : "none"}
        color="#fbbf24"
      />
    ))
  }

  return (
    <div className="book-list-item">
      <Link to={`/books/${book.id}`} className="book-list-item__link">
        <div className="book-list-item__content">
          <div className="book-list-item__image">
            <img 
              src={book.image} 
              alt={book.title}
              className="book-list-item__img"
              onError={(e) => {
                e.target.src = '/assets/images/placeholder-book.jpg'
              }}
            />
          </div>

          <div className="book-list-item__details">
            <div className="book-list-item__main">
              <h3 className="book-list-item__title">{book.title}</h3>
              <p className="book-list-item__author">by {book.author}</p>
              <p className="book-list-item__description">
                {book.description || 'A comprehensive textbook for your course.'}
              </p>
              
              <div className="book-list-item__meta">
                <span className="book-list-item__category">{book.category}</span>
                {book.course && (
                  <span className="book-list-item__course">{book.course}</span>
                )}
                <span className={`book-list-item__stock ${book.inStock ? 'book-list-item__stock--available' : 'book-list-item__stock--unavailable'}`}>
                  {book.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <div className="book-list-item__rating">
                <div className="book-list-item__stars">
                  {renderStars(book.rating)}
                </div>
                <span className="book-list-item__review-count">({book.reviewCount})</span>
              </div>
            </div>

            <div className="book-list-item__sidebar">
              <div className="book-list-item__price">
                <span className="book-list-item__current-price">${book.price.toFixed(2)}</span>
                {book.originalPrice && book.originalPrice > book.price && (
                  <span className="book-list-item__original-price">${book.originalPrice.toFixed(2)}</span>
                )}
              </div>
              
              <div className="book-list-item__actions">
                <button 
                  className="book-list-item__cart-btn"
                  onClick={handleAddToCart}
                  disabled={!book.inStock}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                
                <button className="book-list-item__wishlist-btn">
                  <Heart size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default BookListItem