import React from 'react';
import { Search, X } from 'lucide-react';
import './SearchInput.css';

const SearchInput = ({
  value = '',
  onChange,
  placeholder = 'Tìm kiếm...',
  disabled = false,
  className = '',
  onClear,
  autoFocus = false
}) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const handleClear = () => {
    if (onChange) {
      onChange('');
    }
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className={`search-input ${className} ${disabled ? 'search-input--disabled' : ''}`}>
      <div className="search-input__icon">
        <Search size={18} />
      </div>
      
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className="search-input__field"
        autoFocus={autoFocus}
      />
      
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="search-input__clear"
          disabled={disabled}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;