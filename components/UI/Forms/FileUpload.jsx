import React, { useRef, useState } from 'react';
import { Upload, X, File, Image } from 'lucide-react';
import './FileUpload.css';

const FileUpload = ({
  label,
  accept = '*/*',
  multiple = false,
  maxSize = 5 * 1024 * 1024, // 5MB
  value = [],
  onChange,
  error,
  helperText,
  required = false,
  disabled = false
}) => {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (files) => {
    const validFiles = Array.from(files).filter(file => {
      if (file.size > maxSize) {
        alert(`File ${file.name} vượt quá kích thước cho phép (${maxSize / 1024 / 1024}MB)`);
        return false;
      }
      return true;
    });

    if (multiple) {
      onChange([...value, ...validFiles]);
    } else {
      onChange(validFiles.slice(0, 1));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    handleFileSelect(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const removeFile = (index) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange(newFiles);
  };

  const getFileIcon = (file) => {
    if (file.type.startsWith('image/')) {
      return <Image size={20} />;
    }
    return <File size={20} />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="file-upload">
      {label && (
        <label className="file-upload__label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      <div
        className={`file-upload__dropzone ${dragOver ? 'file-upload__dropzone--active' : ''} ${error ? 'file-upload__dropzone--error' : ''} ${disabled ? 'file-upload__dropzone--disabled' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFileSelect(e.target.files)}
          className="file-upload__input"
          disabled={disabled}
        />
        
        <div className="file-upload__content">
          <Upload size={24} />
          <div className="file-upload__text">
            <p>Kéo thả file vào đây hoặc <span>bấm để chọn file</span></p>
            <small>Chấp nhận: {accept === '*/*' ? 'Tất cả file types' : accept}</small>
            <small>Kích thước tối đa: {formatFileSize(maxSize)}</small>
          </div>
        </div>
      </div>

      {value.length > 0 && (
        <div className="file-upload__previews">
          {value.map((file, index) => (
            <div key={index} className="file-upload__preview">
              <div className="file-upload__preview-info">
                {getFileIcon(file)}
                <div className="file-upload__preview-details">
                  <span className="file-upload__preview-name">{file.name}</span>
                  <span className="file-upload__preview-size">
                    {formatFileSize(file.size)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="file-upload__remove"
                onClick={() => removeFile(index)}
                disabled={disabled}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="file-upload__error">{error}</div>
      )}

      {helperText && !error && (
        <div className="file-upload__helper">{helperText}</div>
      )}
    </div>
  );
};

export default FileUpload;