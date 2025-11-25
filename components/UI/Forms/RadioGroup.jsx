import React from 'react';
import './RadioGroup.css';

const RadioGroup = ({
  label,
  name,
  options = [],
  value,
  onChange,
  disabled = false,
  required = false,
  error,
  helperText,
  className = '',
  inline = false
}) => {
  const handleChange = (optionValue) => {
    if (onChange && !disabled) {
      onChange(optionValue);
    }
  };

  return (
    <div className={`radio-group ${className} ${inline ? 'radio-group--inline' : ''}`}>
      {label && (
        <label className="radio-group__label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      
      <div className={`radio-group__options ${inline ? 'radio-group__options--inline' : ''}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className={`radio-option ${disabled ? 'radio-option--disabled' : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => handleChange(option.value)}
              disabled={disabled}
              className="radio-option__input"
            />
            <span className="radio-option__custom"></span>
            <span className="radio-option__text">{option.label}</span>
          </label>
        ))}
      </div>

      {error && (
        <div className="radio-group__error">{error}</div>
      )}

      {helperText && !error && (
        <div className="radio-group__helper">{helperText}</div>
      )}
    </div>
  );
};

export default RadioGroup;