import React from 'react'
import { Loader } from 'lucide-react'
import './PrimaryButton.css'

const PrimaryButton = ({ 
  children, 
  isLoading = false, 
  disabled = false,
  variant = 'primary',
  size = 'medium',
  ...props 
}) => {
  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    isLoading && 'btn--loading',
    disabled && 'btn--disabled'
  ].filter(Boolean).join(' ')

  return (
    <button 
      className={classNames}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <Loader size={16} className="btn__spinner" />
      )}
      <span className="btn__content">
        {children}
      </span>
    </button>
  )
}

export default PrimaryButton