import React, { useState, useRef, useEffect } from 'react'
import './Slider.css'

const Slider = ({
  min = 0,
  max = 100,
  step = 1,
  value = [min, max],
  onChange,
  formatValue = (val) => val,
  disabled = false,
  className = ''
}) => {
  const [isDragging, setIsDragging] = useState(null)
  const sliderRef = useRef(null)

  const isRange = Array.isArray(value)

  const getPercentage = (val) => {
    return ((val - min) / (max - min)) * 100
  }

  const getValueFromPosition = (clientX) => {
    const slider = sliderRef.current
    if (!slider) return min

    const rect = slider.getBoundingClientRect()
    const percentage = (clientX - rect.left) / rect.width
    const rawValue = min + percentage * (max - min)
    const steppedValue = Math.round(rawValue / step) * step

    return Math.max(min, Math.min(max, steppedValue))
  }

  const handleMouseDown = (index) => (e) => {
    if (disabled) return
    setIsDragging(index)
    e.preventDefault()
  }

  const handleMouseMove = (e) => {
    if (isDragging === null) return

    const newValue = getValueFromPosition(e.clientX)

    if (isRange) {
      const newValues = [...value]
      newValues[isDragging] = newValue

      // Ensure min <= max
      if (isDragging === 0 && newValues[0] > value[1]) {
        newValues[0] = value[1]
      } else if (isDragging === 1 && newValues[1] < value[0]) {
        newValues[1] = value[0]
      }

      onChange(newValues)
    } else {
      onChange(newValue)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(null)
  }

  useEffect(() => {
    if (isDragging !== null) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging])

  const trackStyle = isRange 
    ? {
        left: `${getPercentage(value[0])}%`,
        width: `${getPercentage(value[1]) - getPercentage(value[0])}%`
      }
    : {
        width: `${getPercentage(value)}%`
      }

  return (
    <div className={`slider ${className} ${disabled ? 'slider--disabled' : ''}`}>
      <div
        ref={sliderRef}
        className="slider__track"
        onMouseDown={isRange ? handleMouseDown(0) : handleMouseDown(null)}
      >
        <div className="slider__track-background"></div>
        <div 
          className="slider__track-fill" 
          style={trackStyle}
        ></div>

        {/* Thumb for single value or range min */}
        <div
          className="slider__thumb"
          style={{ left: `${getPercentage(isRange ? value[0] : value)}%` }}
          onMouseDown={handleMouseDown(0)}
        >
          <div className="slider__tooltip">
            {formatValue(isRange ? value[0] : value)}
          </div>
        </div>

        {/* Thumb for range max */}
        {isRange && (
          <div
            className="slider__thumb"
            style={{ left: `${getPercentage(value[1])}%` }}
            onMouseDown={handleMouseDown(1)}
          >
            <div className="slider__tooltip">
              {formatValue(value[1])}
            </div>
          </div>
        )}
      </div>

      {/* Labels */}
      <div className="slider__labels">
        <span className="slider__label">{formatValue(min)}</span>
        <span className="slider__label">{formatValue(max)}</span>
      </div>
    </div>
  )
}

export default Slider