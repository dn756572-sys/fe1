import React, { useEffect } from 'react'
import { X } from 'lucide-react'
import './BaseModal.css'

const BaseModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'medium',
  showCloseButton = true 
}) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="base-modal" onClick={handleBackdropClick}>
      <div className={`base-modal__container base-modal__container--${size}`}>
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="base-modal__header">
            {title && <h2 className="base-modal__title">{title}</h2>}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="base-modal__close-btn"
              >
                <X size={24} />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="base-modal__content">
          {children}
        </div>
      </div>
    </div>
  )
}

export default BaseModal