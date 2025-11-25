import React from 'react'
import './TextInput.css'

const TextInput = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
  icon,
  ...props
}) => {
  return (
    <div className="text-input">
      {label && (
        <label htmlFor={name} className="text-input__label">
          {label}
          {required && <span className="text-input__required">*</span>}
        </label>
      )}
      
      <div className="text-input__wrapper">
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`text-input__field ${
            error ? 'text-input__field--error' : ''
          } ${icon ? 'text-input__field--with-icon' : ''}`}
          {...props}
        />
        
        {icon && (
          <div className="text-input__icon">
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <div className="text-input__error">
          {error}
        </div>
      )}
    </div>
  )
}

export default TextInput