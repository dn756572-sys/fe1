import React from 'react'
import { ChevronDown } from 'lucide-react'
import './SelectInput.css'

const SelectInput = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error,
  ...props
}) => {
  return (
    <div className="select-input">
      {label && (
        <label className="select-input__label">
          {label}
          {required && <span className="select-input__required">*</span>}
        </label>
      )}
      
      <div className="select-input__wrapper">
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`select-input__field ${error ? 'select-input__field--error' : ''}`}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        <ChevronDown size={20} className="select-input__icon" />
      </div>
      
      {error && (
        <div className="select-input__error">
          {error}
        </div>
      )}
    </div>
  )
}

export default SelectInput