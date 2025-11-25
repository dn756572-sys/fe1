import React from 'react'
import './LoadingSpinner.css'

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'primary',
  text 
}) => {
  return (
    <div className={`loading-spinner loading-spinner--${size} loading-spinner--${color}`}>
      <div className="loading-spinner__circle">
        <div className="loading-spinner__segment"></div>
        <div className="loading-spinner__segment"></div>
        <div className="loading-spinner__segment"></div>
        <div className="loading-spinner__segment"></div>
      </div>
      {text && <div className="loading-spinner__text">{text}</div>}
    </div>
  )
}

export default LoadingSpinner