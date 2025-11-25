import React, { useState, useEffect } from 'react';
import { useCategories } from '@/hooks/useCategories';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Folder, Plus, Edit, Trash2, Eye, Search,
  ArrowUpDown, Image, ListTree 
} from 'lucide-react';
import DataTable from '@/components/UI/Tables/DataTable';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import SearchInput from '@/components/UI/Forms/SearchInput';
import ConfirmModal from '@/components/UI/Modals/ConfirmModal';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './CategoryManagement.css';

const CategoryManagement = () => {
  const { user: currentUser } = useAuth();
  const { 
    categories, 
    loading, 
    error,
    fetchCategories, 
    deleteCategory,
    updateCategoryStatus 
  } = useCategories();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteModal, setDeleteModal] = useState({ open: false, category: null });
  const [sortBy, setSortBy] = useState('name');

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const filteredCategories = categories
    .filter(category => {
      const matchesSearch = 
        category.categoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || 
        (statusFilter === 'active' && category.isActive) ||
        (statusFilter === 'inactive' && !category.isActive);

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.categoryName.localeCompare(b.categoryName);
        case 'displayOrder':
          return a.displayOrder - b.displayOrder;
        case 'bookCount':
          return (b.bookCount || 0) - (a.bookCount || 0);
        default:
          return 0;
      }
    });

  const handleDeleteCategory = async (category) => {
    try {
      await deleteCategory(category.id);
      setDeleteModal({ open: false, category: null });
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  const handleStatusToggle = async (category) => {
    try {
      await updateCategoryStatus(category.id, !category.isActive);
    } catch (error) {
      console.error('Error updating category status:', error);
    }
  };

  const getParentCategoryName = (parentId) => {
    if (!parentId) return 'Danh mục gốc';
    const parent = categories.find(cat => cat.id === parentId);
    return parent?.categoryName || 'Không xác định';
  };

  const columns = [
    {
      key: 'name',
      header: 'Tên danh mục',
      render: (category) => (
        <div className="category-info">
          <div className="category-image">
            {category.imageURL ? (
              <img src={category.imageURL} alt={category.categoryName} />
            ) : (
              <Folder size={24} />
            )}
          </div>
          <div className="category-details">
            <div className="category-name">{category.categoryName}</div>
            <div className="category-description">{category.description}</div>
          </div>
        </div>
      )
    },
    {
      key: 'parent',
      header: 'Danh mục cha',
      render: (category) => (
        <span className="parent-category">
          {getParentCategoryName(category.parentCategoryID)}
        </span>
      )
    },
    {
      key: 'displayOrder',
      header: 'Thứ tự',
      render: (category) => (
        <span className="display-order">{category.displayOrder}</span>
      )
    },
    {
      key: 'bookCount',
      header: 'Số sách',
      render: (category) => (
        <span className="book-count">{category.bookCount || 0}</span>
      )
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (category) => (
        <div className="status-cell">
          <span className={`status status--${category.isActive ? 'active' : 'inactive'}`}>
            {category.isActive ? 'Đang hoạt động' : 'Đã ẩn'}
          </span>
          <button 
            className="status-toggle"
            onClick={() => handleStatusToggle(category)}
            title={category.isActive ? 'Ẩn danh mục' : 'Hiện danh mục'}
          >
            {category.isActive ? '👁️' : '🙈'}
          </button>
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Thao tác',
      render: (category) => (
        <div className="category-actions">
          <button className="btn-icon" title="Xem chi tiết">
            <Eye size={16} />
          </button>
          <button className="btn-icon" title="Chỉnh sửa">
            <Edit size={16} />
          </button>
          <button 
            className="btn-icon btn-icon--danger" 
            title="Xóa danh mục"
            onClick={() => setDeleteModal({ open: true, category })}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="category-management">
      <div className="category-management__header">
        <div className="page-title">
          <ListTree size={32} />
          <div>
            <h1>Quản lý Danh mục</h1>
            <p>Quản lý danh mục sách và tài liệu</p>
          </div>
        </div>
        
        <PrimaryButton>
          <Plus size={16} />
          Thêm Danh mục
        </PrimaryButton>
      </div>

      {error && (
        <AlertMessage type="error" message={error} />
      )}

      <div className="category-management__toolbar">
        <div className="toolbar-left">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm kiếm theo tên danh mục, mô tả..."
          />
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Đang hoạt động</option>
            <option value="inactive">Đã ẩn</option>
          </select>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="name">Sắp xếp theo tên</option>
            <option value="displayOrder">Sắp xếp theo thứ tự</option>
            <option value="bookCount">Sắp xếp theo số sách</option>
          </select>
        </div>

        <div className="toolbar-right">
          <div className="category-stats">
            <span>{categories.length} danh mục</span>
            <span>•</span>
            <span>{categories.filter(cat => cat.isActive).length} đang hoạt động</span>
          </div>
        </div>
      </div>

      <div className="category-management__content">
        <DataTable
          columns={columns}
          data={filteredCategories}
          loading={loading}
          emptyMessage="Không tìm thấy danh mục nào"
        />
      </div>

      <ConfirmModal
        isOpen={deleteModal.open}
        title="Xác nhận xóa danh mục"
        message={`Bạn có chắc muốn xóa danh mục "${deleteModal.category?.categoryName}"? Tất cả sách trong danh mục này sẽ được chuyển sang danh mục mặc định.`}
        confirmText="Xóa"
        cancelText="Hủy"
        onConfirm={() => handleDeleteCategory(deleteModal.category)}
        onCancel={() => setDeleteModal({ open: false, category: null })}
        type="danger"
      />
    </div>
  );
};

export default CategoryManagement;