import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  User, 
  Settings, 
  LogOut, 
  BookOpen, 
  ShoppingBag, 
  Heart,
  ChevronDown,
  Shield
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import './UserDropdown.css'

const UserDropdown = () => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsOpen(false)
  }

  if (!isAuthenticated || !user) {
    return null
  }

  // Tạo tên hiển thị từ firstName và lastName
  const displayName = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user.email

  // Tạo role hiển thị
  const displayRole = user.userType === 'Admin' ? 'Administrator' :
                     user.userType === 'Faculty' ? 'Faculty' :
                     'Student'

  const menuItems = [
    {
      label: 'My Profile',
      icon: User,
      href: '/profile',
      description: 'View and edit your profile'
    },
    {
      label: 'My Orders',
      icon: ShoppingBag,
      href: '/profile/orders',
      description: 'View order history'
    },
    {
      label: 'My Courses',
      icon: BookOpen,
      href: '/profile/courses',
      description: 'Manage your courses'
    },
    {
      label: 'Wishlist',
      icon: Heart,
      href: '/profile/wishlist',
      description: 'Saved items'
    },
    {
      label: 'Settings',
      icon: Settings,
      href: '/profile/settings',
      description: 'Account settings'
    }
  ]

  // Add admin link if user is admin
  if (user.userType === 'Admin') {
    menuItems.unshift({
      label: 'Admin Dashboard',
      icon: Shield,
      href: '/admin',
      description: 'Administrator panel'
    })
  }

  // Add faculty link if user is faculty
  if (user.userType === 'Faculty') {
    menuItems.unshift({
      label: 'Faculty Portal',
      icon: BookOpen,
      href: '/faculty',
      description: 'Faculty resources'
    })
  }

  return (
    <div className="user-dropdown" ref={dropdownRef}>
      <button
        className="user-dropdown__trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="user-dropdown__avatar">
          {displayName?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <span className="user-dropdown__name">
          {displayName}
        </span>
        <ChevronDown 
          size={16} 
          className={`user-dropdown__chevron ${isOpen ? 'user-dropdown__chevron--open' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="user-dropdown__menu">
          {/* User Info */}
          <div className="user-dropdown__header">
            <div className="user-dropdown__user-info">
              <div className="user-dropdown__avatar user-dropdown__avatar--large">
                {displayName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <div className="user-dropdown__user-name">{displayName}</div>
                <div className="user-dropdown__user-email">{user.email}</div>
                <div className="user-dropdown__user-role">
                  {displayRole}
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="user-dropdown__items">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link
                  key={index}
                  to={item.href}
                  className="user-dropdown__item"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="user-dropdown__item-icon">
                    <Icon size={18} />
                  </div>
                  <div className="user-dropdown__item-content">
                    <div className="user-dropdown__item-label">
                      {item.label}
                    </div>
                    <div className="user-dropdown__item-description">
                      {item.description}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Logout */}
          <div className="user-dropdown__footer">
            <button
              onClick={handleLogout}
              className="user-dropdown__logout-btn"
            >
              <LogOut size={18} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserDropdown