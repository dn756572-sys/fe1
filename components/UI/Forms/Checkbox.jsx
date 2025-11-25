import React from 'react';
import './Checkbox.css';

const Checkbox = ({
  label,
  checked = false,
  onChange,
  disabled = false,
  indeterminate = false,
  className = '',
  name,
  value,
  helperText
}) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.checked, e);
    }
  };

  return (
    <div className={`checkbox ${className} ${disabled ? 'checkbox--disabled' : ''}`}>
      <label className="checkbox__label">
        <input
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          name={name}
          value={value}
          className="checkbox__input"
          ref={(input) => {
            if (input) {
              input.indeterminate = indeterminate;
            }
          }}
        />
        <span className="checkbox__custom"></span>
        {label && <span className="checkbox__text">{label}</span>}
      </label>
      {helperText && (
        <div className="checkbox__helper">{helperText}</div>
      )}
    </div>
  );
};

export default Checkbox;