import React from 'react'
import { X, ShoppingBag } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useNavigate } from 'react-router-dom'
import CartItem from './CartItem'
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton'
import './CartSidebar.css'

const CartSidebar = ({ isOpen, onClose }) => {
  const { items, getCartTotal, getCartItemsCount } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  const handleContinueShopping = () => {
    onClose()
    navigate('/books')
  }

  if (!isOpen) return null

  return (
    <div className="cart-sidebar">
      <div className="cart-sidebar__overlay" onClick={onClose} />
      
      <div className="cart-sidebar__content">
        {/* Header */}
        <div className="cart-sidebar__header">
          <div className="cart-sidebar__title">
            <ShoppingBag size={24} />
            <span>Shopping Cart ({getCartItemsCount()})</span>
          </div>
          <button onClick={onClose} className="cart-sidebar__close">
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="cart-sidebar__items">
          {items.length === 0 ? (
            <div className="cart-sidebar__empty">
              <ShoppingBag size={48} />
              <h3>Your cart is empty</h3>
              <p>Add some books to get started</p>
            </div>
          ) : (
            items.map(item => (
              <CartItem key={item.id} item={item} />
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-sidebar__footer">
            <div className="cart-sidebar__total">
              <span>Subtotal:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <div className="cart-sidebar__actions">
              <PrimaryButton
                onClick={handleCheckout}
                className="cart-sidebar__checkout-btn"
              >
                Proceed to Checkout
              </PrimaryButton>
              
              <button
                onClick={handleContinueShopping}
                className="cart-sidebar__continue-btn"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CartSidebar