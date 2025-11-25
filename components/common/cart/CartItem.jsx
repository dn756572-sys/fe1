import React from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import './CartItem.css'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return
    updateQuantity(item.id, newQuantity)
  }

  const handleRemove = () => {
    removeFromCart(item.id)
  }

  const totalPrice = item.price * item.quantity

  return (
    <div className="cart-item">
      <div className="cart-item__image">
        <img 
          src={item.image || '/assets/images/common/placeholder-book.jpg'} 
          alt={item.title}
          className="cart-item__img"
          onError={(e) => {
            e.target.src = '/assets/images/common/placeholder-book.jpg'
          }}
        />
      </div>

      <div className="cart-item__details">
        <h3 className="cart-item__title">{item.title}</h3>
        <p className="cart-item__author">by {item.author}</p>
        <p className="cart-item__course">Course: {item.course || 'General'}</p>
        
        <div className="cart-item__price">
          ${item.price.toFixed(2)}
        </div>
      </div>

      <div className="cart-item__controls">
        <div className="cart-item__quantity">
          <button
            className="cart-item__quantity-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            <Minus size={16} />
          </button>
          <span className="cart-item__quantity-display">
            {item.quantity}
          </span>
          <button
            className="cart-item__quantity-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          className="cart-item__remove-btn"
          onClick={handleRemove}
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="cart-item__total">
        ${totalPrice.toFixed(2)}
      </div>
    </div>
  )
}

export default CartItem