import React from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import './AlertMessage.css'

const AlertMessage = ({ 
  type = 'info', 
  title, 
  message, 
  onClose,
  showCloseButton = true,
  children 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} />
      case 'error':
        return <XCircle size={20} />
      case 'warning':
        return <AlertTriangle size={20} />
      default:
        return <Info size={20} />
    }
  }

  const getClassName = () => {
    return `alert-message alert-message--${type}`
  }

  return (
    <div className={getClassName()}>
      <div className="alert-message__icon">
        {getIcon()}
      </div>
      
      <div className="alert-message__content">
        {title && <h4 className="alert-message__title">{title}</h4>}
        {message && <p className="alert-message__message">{message}</p>}
        {children}
      </div>

      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="alert-message__close-btn"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}

export default AlertMessage