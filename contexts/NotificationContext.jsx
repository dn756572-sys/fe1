import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'
import './NotificationContext.css'

const NotificationContext = createContext(undefined)

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }, [])

  const addNotification = useCallback((notification) => {
    const id = Date.now() + Math.random()
    const newNotification = {
      id,
      type: 'info',
      duration: 5000,
      ...notification
    }

    setNotifications(prev => [...prev, newNotification])

    if (newNotification.duration !== 0) {
      setTimeout(() => {
        removeNotification(id)
      }, newNotification.duration)
    }

    return id
  }, [removeNotification])

  const success = useCallback((message, options = {}) => {
    return addNotification({ type: 'success', message, ...options })
  }, [addNotification])

  const error = useCallback((message, options = {}) => {
    return addNotification({ type: 'error', message, ...options })
  }, [addNotification])

  const warning = useCallback((message, options = {}) => {
    return addNotification({ type: 'warning', message, ...options })
  }, [addNotification])

  const info = useCallback((message, options = {}) => {
    return addNotification({ type: 'info', message, ...options })
  }, [addNotification])

  const NotificationContainer = () => {
    const getIcon = (type) => {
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

    const getClassName = (type) => {
      switch (type) {
        case 'success':
          return 'notification--success'
        case 'error':
          return 'notification--error'
        case 'warning':
          return 'notification--warning'
        default:
          return 'notification--info'
      }
    }

    return (
      <div className="notification-container">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`notification ${getClassName(notification.type)}`}
          >
            <div className="notification__icon">
              {getIcon(notification.type)}
            </div>
            <div className="notification__content">
              <p className="notification__message">{notification.message}</p>
            </div>
            <button
              className="notification__close"
              onClick={() => removeNotification(notification.id)}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    )
  }

  const value = {
    success,
    error,
    warning,
    info,
    removeNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  )
}