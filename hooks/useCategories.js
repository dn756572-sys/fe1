import { useState, useEffect } from 'react';
import categoryService from '@/services/categoryService';

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoryService.getCategories(params);
      setCategories(data.categories || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi tải danh sách danh mục');
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = async (id) => {
    try {
      setError(null);
      const category = await categoryService.getCategoryById(id);
      return category;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải thông tin danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const createCategory = async (categoryData) => {
    try {
      setError(null);
      const newCategory = await categoryService.createCategory(categoryData);
      setCategories(prev => [...prev, newCategory]);
      return newCategory;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tạo danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateCategory = async (id, categoryData) => {
    try {
      setError(null);
      const updatedCategory = await categoryService.updateCategory(id, categoryData);
      setCategories(prev => prev.map(category => 
        category.id === parseInt(id) ? { ...category, ...updatedCategory } : category
      ));
      return updatedCategory;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const deleteCategory = async (id) => {
    try {
      setError(null);
      await categoryService.deleteCategory(id);
      setCategories(prev => prev.filter(category => category.id !== parseInt(id)));
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi xóa danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateCategoryStatus = async (id, isActive) => {
    try {
      setError(null);
      const updatedCategory = await categoryService.updateCategoryStatus(id, isActive);
      setCategories(prev => prev.map(category => 
        category.id === parseInt(id) ? { ...category, ...updatedCategory } : category
      ));
      return updatedCategory;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật trạng thái danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getCategoryTree = async () => {
    try {
      setError(null);
      const tree = await categoryService.getCategoryTree();
      return tree;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải cây danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const reorderCategories = async (categoryOrders) => {
    try {
      setError(null);
      await categoryService.reorderCategories(categoryOrders);
      // Refresh categories after reordering
      await fetchCategories();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi sắp xếp danh mục';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    updateCategoryStatus,
    getCategoryTree,
    reorderCategories,
    clearError
  };
};

export { useCategories };