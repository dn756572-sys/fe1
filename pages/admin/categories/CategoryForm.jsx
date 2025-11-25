import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCategories } from '@/hooks/useCategories';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  ArrowLeft, Save, Folder, Image, ListTree, 
  Eye, EyeOff, Upload 
} from 'lucide-react';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import TextInput from '@/components/UI/Forms/TextInput';
import SelectInput from '@/components/UI/Forms/SelectInput';
import FileUpload from '@/components/UI/Forms/FileUpload';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './CategoryForm.css';

const CategoryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { 
    categories, 
    loading, 
    error,
    createCategory, 
    updateCategory,
    fetchCategories 
  } = useCategories();
  
  const [formData, setFormData] = useState({
    categoryName: '',
    description: '',
    parentCategoryID: '',
    displayOrder: 0,
    imageURL: '',
    isActive: true
  });
  const [imageFile, setImageFile] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEdit = Boolean(id);
  const currentCategory = categories.find(cat => cat.id === parseInt(id));

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (isEdit && currentCategory) {
      setFormData({
        categoryName: currentCategory.categoryName || '',
        description: currentCategory.description || '',
        parentCategoryID: currentCategory.parentCategoryID || '',
        displayOrder: currentCategory.displayOrder || 0,
        imageURL: currentCategory.imageURL || '',
        isActive: currentCategory.isActive !== false
      });
    }
  }, [isEdit, currentCategory]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setFormError('');
  };

  const handleImageUpload = (files) => {
    if (files.length > 0) {
      setImageFile(files[0]);
      // In a real app, you would upload the file and get the URL
      // For now, we'll use a placeholder
      const imageUrl = URL.createObjectURL(files[0]);
      handleInputChange('imageURL', imageUrl);
    }
  };

  const validateForm = () => {
    if (!formData.categoryName.trim()) {
      setFormError('Tên danh mục là bắt buộc');
      return false;
    }

    if (formData.categoryName.length < 2) {
      setFormError('Tên danh mục phải có ít nhất 2 ký tự');
      return false;
    }

    if (formData.parentCategoryID && formData.parentCategoryID === id) {
      setFormError('Danh mục không thể là cha của chính nó');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const submitData = { ...formData };
      
      // Convert empty string to null for parentCategoryID
      if (submitData.parentCategoryID === '') {
        submitData.parentCategoryID = null;
      }

      if (isEdit) {
        await updateCategory(id, submitData);
      } else {
        await createCategory(submitData);
      }
      
      navigate('/admin/categories');
    } catch (error) {
      setFormError(error.message || 'Có lỗi xảy ra khi lưu danh mục');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter out current category and its children from parent options
  const getParentOptions = () => {
    const options = [
      { value: '', label: 'Không có (Danh mục gốc)' }
    ];

    const filteredCategories = categories.filter(category => {
      if (isEdit) {
        // In edit mode, exclude current category and its descendants
        return category.id !== parseInt(id) && !isDescendant(category, parseInt(id));
      }
      return true;
    });

    filteredCategories.forEach(category => {
      options.push({
        value: category.id,
        label: category.categoryName
      });
    });

    return options;
  };

  const isDescendant = (category, parentId) => {
    let current = category;
    while (current.parentCategoryID) {
      if (current.parentCategoryID === parentId) {
        return true;
      }
      current = categories.find(cat => cat.id === current.parentCategoryID);
      if (!current) break;
    }
    return false;
  };

  const getCategoryBreadcrumb = (categoryId) => {
    if (!categoryId) return 'Danh mục gốc';
    
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return 'Không xác định';
    
    let breadcrumb = category.categoryName;
    let parentId = category.parentCategoryID;
    
    while (parentId) {
      const parent = categories.find(cat => cat.id === parentId);
      if (parent) {
        breadcrumb = `${parent.categoryName} → ${breadcrumb}`;
        parentId = parent.parentCategoryID;
      } else {
        break;
      }
    }
    
    return breadcrumb;
  };

  return (
    <div className="category-form">
      <div className="category-form__header">
        <button 
          className="back-button"
          onClick={() => navigate('/admin/categories')}
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="page-title">
          <Folder size={32} />
          <div>
            <h1>{isEdit ? 'Chỉnh sửa Danh mục' : 'Thêm Danh mục mới'}</h1>
            <p>{isEdit ? 'Cập nhật thông tin danh mục' : 'Tạo danh mục mới cho sách và tài liệu'}</p>
          </div>
        </div>
      </div>

      {(error || formError) && (
        <AlertMessage type="error" message={error || formError} />
      )}

      <form onSubmit={handleSubmit} className="category-form__content">
        <div className="form-sections">
          {/* Basic Information */}
          <div className="form-section">
            <h3>
              <Folder size={20} />
              Thông tin cơ bản
            </h3>
            
            <div className="form-row">
              <TextInput
                label="Tên danh mục *"
                value={formData.categoryName}
                onChange={(value) => handleInputChange('categoryName', value)}
                placeholder="Nhập tên danh mục"
                required
                maxLength={100}
              />
              
              <SelectInput
                label="Danh mục cha"
                value={formData.parentCategoryID}
                onChange={(value) => handleInputChange('parentCategoryID', value)}
                options={getParentOptions()}
                helperText={formData.parentCategoryID ? 
                  `Vị trí: ${getCategoryBreadcrumb(formData.parentCategoryID)}` : 
                  'Danh mục sẽ được đặt ở cấp cao nhất'
                }
              />
            </div>

            <div className="form-row">
              <TextInput
                label="Thứ tự hiển thị"
                type="number"
                value={formData.displayOrder}
                onChange={(value) => handleInputChange('displayOrder', parseInt(value) || 0)}
                placeholder="0"
                min="0"
                max="999"
                helperText="Số càng nhỏ hiển thị càng trước"
              />
              
              <div className="form-group">
                <label className="form-label">Trạng thái</label>
                <div className="status-toggle-group">
                  <button
                    type="button"
                    className={`status-toggle ${formData.isActive ? 'status-toggle--active' : ''}`}
                    onClick={() => handleInputChange('isActive', true)}
                  >
                    <Eye size={16} />
                    Đang hoạt động
                  </button>
                  <button
                    type="button"
                    className={`status-toggle ${!formData.isActive ? 'status-toggle--active' : ''}`}
                    onClick={() => handleInputChange('isActive', false)}
                  >
                    <EyeOff size={16} />
                    Đã ẩn
                  </button>
                </div>
              </div>
            </div>

            <div className="form-row full-width">
              <TextInput
                label="Mô tả"
                value={formData.description}
                onChange={(value) => handleInputChange('description', value)}
                placeholder="Mô tả ngắn về danh mục..."
                multiline
                rows={3}
                maxLength={500}
                helperText={`${formData.description.length}/500 ký tự`}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="form-section">
            <h3>
              <Image size={20} />
              Hình ảnh danh mục
            </h3>
            
            <div className="form-row full-width">
              <FileUpload
                label="Hình ảnh đại diện"
                accept="image/*"
                multiple={false}
                maxSize={2 * 1024 * 1024} // 2MB
                value={imageFile ? [imageFile] : []}
                onChange={handleImageUpload}
                helperText="Hỗ trợ: JPG, PNG, GIF. Tối đa 2MB"
              />
            </div>

            {(formData.imageURL || imageFile) && (
              <div className="image-preview">
                <div className="image-preview__label">Xem trước:</div>
                <div className="image-preview__container">
                  <img 
                    src={formData.imageURL} 
                    alt="Preview" 
                    className="image-preview__image"
                  />
                  <button
                    type="button"
                    className="image-preview__remove"
                    onClick={() => {
                      setImageFile(null);
                      handleInputChange('imageURL', '');
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Category Preview */}
          <div className="form-section">
            <h3>
              <ListTree size={20} />
              Xem trước
            </h3>
            
            <div className="category-preview">
              <div className="preview-card">
                <div className="preview-image">
                  {formData.imageURL ? (
                    <img src={formData.imageURL} alt="Preview" />
                  ) : (
                    <Folder size={24} />
                  )}
                </div>
                <div className="preview-content">
                  <h4 className="preview-name">
                    {formData.categoryName || 'Tên danh mục'}
                  </h4>
                  <p className="preview-description">
                    {formData.description || 'Mô tả danh mục sẽ hiển thị ở đây...'}
                  </p>
                  <div className="preview-meta">
                    <span className={`status status--${formData.isActive ? 'active' : 'inactive'}`}>
                      {formData.isActive ? 'Đang hoạt động' : 'Đã ẩn'}
                    </span>
                    {formData.parentCategoryID && (
                      <span className="parent-info">
                        Danh mục con của: {getCategoryBreadcrumb(formData.parentCategoryID)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/admin/categories')}
            disabled={isSubmitting}
          >
            Hủy
          </button>
          
          <PrimaryButton
            type="submit"
            disabled={isSubmitting || loading}
          >
            <Save size={16} />
            {isSubmitting ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Tạo Danh mục'}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;