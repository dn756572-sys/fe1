import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUsers } from '@/hooks/useUsers';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  ArrowLeft, Save, User, Mail, Phone, Calendar, 
  Lock, Building, GraduationCap
} from 'lucide-react';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import TextInput from '@/components/UI/Forms/TextInput';
import SelectInput from '@/components/UI/Forms/SelectInput';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './UserForm.css';

const UserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { 
    users, 
    loading, 
    error,
    createUser, 
    updateUser,
    fetchUsers 
  } = useUsers();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    userCode: '',
    userType: 'Student',
    universityId: '',
    dateOfBirth: '',
    gender: '',
    password: '',
    confirmPassword: ''
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEdit = Boolean(id);
  const currentUserData = users.find(u => u.id === parseInt(id));

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    if (isEdit && currentUserData) {
      setFormData({
        firstName: currentUserData.firstName || '',
        lastName: currentUserData.lastName || '',
        email: currentUserData.email || '',
        phone: currentUserData.phone || '',
        userCode: currentUserData.userCode || '',
        userType: currentUserData.userType || 'Student',
        universityId: currentUserData.universityId || '',
        dateOfBirth: currentUserData.dateOfBirth || '',
        gender: currentUserData.gender || '',
        password: '',
        confirmPassword: ''
      });
    }
  }, [isEdit, currentUserData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setFormError('');
  };

  const validateForm = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setFormError('Vui lòng điền đầy đủ thông tin bắt buộc');
      return false;
    }

    if (!isEdit && (!formData.password || formData.password.length < 6)) {
      setFormError('Mật khẩu phải có ít nhất 6 ký tự');
      return false;
    }

    if (!isEdit && formData.password !== formData.confirmPassword) {
      setFormError('Mật khẩu xác nhận không khớp');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError('Email không hợp lệ');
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
      if (!isEdit) {
        delete submitData.confirmPassword;
      } else {
        // Don't send password if empty in edit mode
        if (!submitData.password) {
          delete submitData.password;
        }
        delete submitData.confirmPassword;
      }

      if (isEdit) {
        await updateUser(id, submitData);
      } else {
        await createUser(submitData);
      }
      
      navigate('/admin/users');
    } catch (error) {
      setFormError(error.message || 'Có lỗi xảy ra khi lưu user');
    } finally {
      setIsSubmitting(false);
    }
  };

  const userTypes = [
    { value: 'Student', label: 'Sinh viên' },
    { value: 'Faculty', label: 'Giảng viên' },
    { value: 'Admin', label: 'Quản trị viên' }
  ];

  const genders = [
    { value: 'M', label: 'Nam' },
    { value: 'F', label: 'Nữ' },
    { value: 'O', label: 'Khác' }
  ];

  // Mock universities - replace with actual API call
  const universities = [
    { id: 1, universityName: 'Đại học Bách Khoa Hà Nội' },
    { id: 2, universityName: 'Đại học Kinh tế Quốc dân' }
  ];

  return (
    <div className="user-form">
      <div className="user-form__header">
        <button 
          className="back-button"
          onClick={() => navigate('/admin/users')}
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="page-title">
          <User size={32} />
          <div>
            <h1>{isEdit ? 'Chỉnh sửa User' : 'Thêm User mới'}</h1>
            <p>{isEdit ? 'Cập nhật thông tin user' : 'Thêm user mới vào hệ thống'}</p>
          </div>
        </div>
      </div>

      {(error || formError) && (
        <AlertMessage type="error" message={error || formError} />
      )}

      <form onSubmit={handleSubmit} className="user-form__content">
        <div className="form-section">
          <h3>Thông tin cơ bản</h3>
          
          <div className="form-row">
            <TextInput
              label="Họ *"
              value={formData.lastName}
              onChange={(value) => handleInputChange('lastName', value)}
              placeholder="Nhập họ"
              icon={<User size={16} />}
              required
            />
            
            <TextInput
              label="Tên *"
              value={formData.firstName}
              onChange={(value) => handleInputChange('firstName', value)}
              placeholder="Nhập tên"
              required
            />
          </div>

          <div className="form-row">
            <TextInput
              label="Email *"
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange('email', value)}
              placeholder="user@example.com"
              icon={<Mail size={16} />}
              required
            />
            
            <TextInput
              label="Số điện thoại"
              value={formData.phone}
              onChange={(value) => handleInputChange('phone', value)}
              placeholder="+84 123 456 789"
              icon={<Phone size={16} />}
            />
          </div>

          <div className="form-row">
            <TextInput
              label="Mã User *"
              value={formData.userCode}
              onChange={(value) => handleInputChange('userCode', value)}
              placeholder="B20DCCN001"
              required
            />
            
            <SelectInput
              label="Loại User *"
              value={formData.userType}
              onChange={(value) => handleInputChange('userType', value)}
              options={userTypes}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Thông tin bổ sung</h3>
          
          <div className="form-row">
            <SelectInput
              label="Trường Đại học"
              value={formData.universityId}
              onChange={(value) => handleInputChange('universityId', value)}
              options={universities.map(u => ({ 
                value: u.id, 
                label: u.universityName 
              }))}
              icon={<Building size={16} />}
            />
            
            <TextInput
              label="Ngày sinh"
              type="date"
              value={formData.dateOfBirth}
              onChange={(value) => handleInputChange('dateOfBirth', value)}
              icon={<Calendar size={16} />}
            />
          </div>

          <div className="form-row">
            <SelectInput
              label="Giới tính"
              value={formData.gender}
              onChange={(value) => handleInputChange('gender', value)}
              options={genders}
            />
          </div>
        </div>

        {(!isEdit || formData.password) && (
          <div className="form-section">
            <h3>Thông tin mật khẩu</h3>
            
            <div className="form-row">
              <TextInput
                label={isEdit ? "Mật khẩu mới (để trống nếu không đổi)" : "Mật khẩu *"}
                type="password"
                value={formData.password}
                onChange={(value) => handleInputChange('password', value)}
                placeholder="••••••••"
                icon={<Lock size={16} />}
                required={!isEdit}
              />
              
              <TextInput
                label="Xác nhận mật khẩu *"
                type="password"
                value={formData.confirmPassword}
                onChange={(value) => handleInputChange('confirmPassword', value)}
                placeholder="••••••••"
                icon={<Lock size={16} />}
                required={!isEdit}
              />
            </div>
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/admin/users')}
          >
            Hủy
          </button>
          
          <PrimaryButton
            type="submit"
            disabled={isSubmitting || loading}
          >
            <Save size={16} />
            {isSubmitting ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Tạo User'}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
};

export default UserForm;