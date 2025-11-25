import React, { useState } from 'react'
import { Upload, X } from 'lucide-react'
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton'
import TextInput from '@/components/UI/Forms/TextInput'
import SelectInput from '@/components/UI/Forms/SelectInput'
import './BookForm.css'

const BookForm = ({ book, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: book?.title || '',
    author: book?.author || '',
    isbn: book?.isbn || '',
    description: book?.description || '',
    price: book?.price || '',
    discountPrice: book?.discountPrice || '',
    stock: book?.stock || 0,
    category: book?.category || '',
    course: book?.course || '',
    publisher: book?.publisher || '',
    edition: book?.edition || '',
    pages: book?.pages || '',
    language: book?.language || 'English',
    status: book?.status || 'active'
  })

  const [coverImage, setCoverImage] = useState(book?.coverImage || null)
  const [errors, setErrors] = useState({})

  const categories = [
    'Computer Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Engineering',
    'Business',
    'Humanities',
    'Social Sciences'
  ]

  const courses = [
    'CS101', 'CS102', 'MATH201', 'MATH202', 'PHY301', 'PHY302',
    'CHEM101', 'BIO101', 'ENG201', 'BUS101', 'HUM101'
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.author.trim()) newErrors.author = 'Author is required'
    if (!formData.isbn.trim()) newErrors.isbn = 'ISBN is required'
    if (!formData.price) newErrors.price = 'Price is required'
    if (!formData.category) newErrors.category = 'Category is required'
    if (!formData.course) newErrors.course = 'Course is required'

    if (formData.price && formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0'
    }

    if (formData.discountPrice && formData.discountPrice >= formData.price) {
      newErrors.discountPrice = 'Discount price must be less than regular price'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      // Submit form data
      console.log('Form submitted:', formData)
      onSuccess()
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCoverImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setCoverImage(null)
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <div className="book-form__content">
        {/* Basic Information */}
        <div className="book-form__section">
          <h3 className="book-form__section-title">Basic Information</h3>
          
          <div className="book-form__row">
            <TextInput
              label="Book Title"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              error={errors.title}
              required
              placeholder="Enter book title"
            />
            <TextInput
              label="Author"
              value={formData.author}
              onChange={(e) => handleInputChange('author', e.target.value)}
              error={errors.author}
              required
              placeholder="Enter author name"
            />
          </div>

          <div className="book-form__row">
            <TextInput
              label="ISBN"
              value={formData.isbn}
              onChange={(e) => handleInputChange('isbn', e.target.value)}
              error={errors.isbn}
              required
              placeholder="978-0123456789"
            />
            <SelectInput
              label="Category"
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              options={categories.map(cat => ({ value: cat, label: cat }))}
              error={errors.category}
              required
            />
          </div>

          <div className="book-form__row">
            <SelectInput
              label="Course"
              value={formData.course}
              onChange={(e) => handleInputChange('course', e.target.value)}
              options={courses.map(course => ({ value: course, label: course }))}
              error={errors.course}
              required
            />
            <SelectInput
              label="Status"
              value={formData.status}
              onChange={(e) => handleInputChange('status', e.target.value)}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'out_of_stock', label: 'Out of Stock' }
              ]}
            />
          </div>

          <TextInput
            label="Description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Enter book description"
            multiline
            rows={4}
          />
        </div>

        {/* Pricing & Inventory */}
        <div className="book-form__section">
          <h3 className="book-form__section-title">Pricing & Inventory</h3>
          
          <div className="book-form__row">
            <TextInput
              label="Price ($)"
              type="number"
              value={formData.price}
              onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || '')}
              error={errors.price}
              required
              min="0"
              step="0.01"
            />
            <TextInput
              label="Discount Price ($)"
              type="number"
              value={formData.discountPrice}
              onChange={(e) => handleInputChange('discountPrice', parseFloat(e.target.value) || '')}
              error={errors.discountPrice}
              min="0"
              step="0.01"
            />
            <TextInput
              label="Stock Quantity"
              type="number"
              value={formData.stock}
              onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || 0)}
              min="0"
            />
          </div>
        </div>

        {/* Additional Information */}
        <div className="book-form__section">
          <h3 className="book-form__section-title">Additional Information</h3>
          
          <div className="book-form__row">
            <TextInput
              label="Publisher"
              value={formData.publisher}
              onChange={(e) => handleInputChange('publisher', e.target.value)}
              placeholder="Enter publisher name"
            />
            <TextInput
              label="Edition"
              value={formData.edition}
              onChange={(e) => handleInputChange('edition', e.target.value)}
              placeholder="e.g., 3rd Edition"
            />
          </div>

          <div className="book-form__row">
            <TextInput
              label="Number of Pages"
              type="number"
              value={formData.pages}
              onChange={(e) => handleInputChange('pages', parseInt(e.target.value) || '')}
              min="1"
            />
            <SelectInput
              label="Language"
              value={formData.language}
              onChange={(e) => handleInputChange('language', e.target.value)}
              options={[
                { value: 'English', label: 'English' },
                { value: 'Spanish', label: 'Spanish' },
                { value: 'French', label: 'French' },
                { value: 'German', label: 'German' }
              ]}
            />
          </div>
        </div>

        {/* Cover Image */}
        <div className="book-form__section">
          <h3 className="book-form__section-title">Cover Image</h3>
          
          <div className="book-form__image-upload">
            {coverImage ? (
              <div className="book-form__image-preview">
                <img src={coverImage} alt="Book cover" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="book-form__remove-image"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className="book-form__upload-area">
                <Upload size={32} />
                <span>Click to upload cover image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="book-form__file-input"
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="book-form__actions">
        <PrimaryButton
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </PrimaryButton>
        <PrimaryButton type="submit">
          {book ? 'Update Book' : 'Add Book'}
        </PrimaryButton>
      </div>
    </form>
  )
}

export default BookForm