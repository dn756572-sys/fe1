import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import './BookCard.css'

const BookCard = ({ book }) => {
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
    <div className="book-card">
      <Link to={`/books/${book.id}`} className="book-card__link">
        <div className="book-card__image">
          <img 
            src={book.image} 
            alt={book.title}
            className="book-card__img"
            onError={(e) => {
              e.target.src = '/assets/images/placeholder-book.jpg'
            }}
          />
          <button className="book-card__wishlist">
            <Heart size={18} />
          </button>
        </div>

        <div className="book-card__content">
          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__author">{book.author}</p>
          
          <div className="book-card__rating">
            <div className="book-card__stars">
              {renderStars(book.rating)}
            </div>
            <span className="book-card__review-count">({book.reviewCount})</span>
          </div>
          
          <div className="book-card__footer">
            <div className="book-card__price">
              <span className="book-card__current-price">${book.price.toFixed(2)}</span>
              {book.originalPrice && book.originalPrice > book.price && (
                <span className="book-card__original-price">${book.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <button 
              className="book-card__cart-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default BookCard