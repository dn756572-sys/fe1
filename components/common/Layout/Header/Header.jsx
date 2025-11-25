import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import SearchBar from './SearchBar'
import UserDropdown from './UserDropdown'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const { items } = useCart()
  const navigate = useNavigate()

  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="header">
      <div className="header__container">
        {/* Logo */}
        <Link to="/" className="header__logo">
          <div className="header__logo-text">UniBookstore</div>
          <span className="header__logo-text">UniBookstore</span>
        </Link>

        {/* Navigation */}
        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <Link to="/books" className="header__nav-link">
            Books
          </Link>
          <Link to="/categories" className="header__nav-link">
            Categories
          </Link>
          <Link to="/textbooks" className="header__nav-link">
            Textbooks
          </Link>
          <Link to="/about" className="header__nav-link">
            About
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="header__search">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="header__actions">
          {/* Cart */}
          <button 
            className="header__action-btn"
            onClick={() => navigate('/cart')}
          >
            <ShoppingCart size={20} />
            {cartItemsCount > 0 && (
              <span className="header__cart-badge">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* User Menu */}
          {isAuthenticated ? (
            <UserDropdown user={user} />
          ) : (
            <div className="header__auth-buttons">
              <Link to="/login" className="btn btn--outline">
                Login
              </Link>
              <Link to="/register" className="btn btn--primary">
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="header__menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header