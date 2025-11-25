import { useState, useEffect } from 'react';
import userService from '@/services/userService';

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUsers(params);
      setUsers(data.users || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi tải danh sách users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData) => {
    try {
      setError(null);
      const newUser = await userService.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tạo user';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateUser = async (id, userData) => {
    try {
      setError(null);
      const updatedUser = await userService.updateUser(id, userData);
      setUsers(prev => prev.map(user => 
        user.id === parseInt(id) ? { ...user, ...updatedUser } : user
      ));
      return updatedUser;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật user';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const deleteUser = async (id) => {
    try {
      setError(null);
      await userService.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== parseInt(id)));
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi xóa user';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateUserStatus = async (id, isActive) => {
    try {
      setError(null);
      const updatedUser = await userService.updateUserStatus(id, isActive);
      setUsers(prev => prev.map(user => 
        user.id === parseInt(id) ? { ...user, ...updatedUser } : user
      ));
      return updatedUser;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật trạng thái user';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    updateUserStatus,
    clearError
  };
};

export { useUsers };