import React from 'react'
import { Star } from 'lucide-react'

const BookRating = ({ rating, reviewCount, size = 'medium' }) => {
  const starSize = size === 'large' ? 24 : size === 'small' ? 16 : 20
  
  return (
    <div className="book-rating">
      <div className="book-rating__stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={starSize}
            fill={star <= Math.floor(rating) ? "currentColor" : "none"}
            color={star <= rating ? "#FFD700" : "#DDD"}
          />
        ))}
      </div>
      <span className="book-rating__text">
        {rating} ({reviewCount} reviews)
      </span>
    </div>
  )
}

export default BookRating