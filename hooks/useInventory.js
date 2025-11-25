import { useState, useEffect } from 'react';
import inventoryService from '@/services/inventoryService';

const useInventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInventory = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await inventoryService.getInventory(params);
      setInventory(data.inventory || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi tải danh sách tồn kho');
      console.error('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  const getInventoryItem = async (id) => {
    try {
      setError(null);
      const item = await inventoryService.getInventoryItem(id);
      return item;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải thông tin tồn kho';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateStock = async (variantId, quantity, notes = '') => {
    try {
      setError(null);
      const updatedItem = await inventoryService.updateStock(variantId, quantity, notes);
      setInventory(prev => prev.map(item => 
        item.variantID === variantId ? { ...item, ...updatedItem } : item
      ));
      return updatedItem;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật tồn kho';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getStockMovements = async (params = {}) => {
    try {
      setError(null);
      const movements = await inventoryService.getStockMovements(params);
      return movements;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải lịch sử tồn kho';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getLowStockAlerts = async () => {
    try {
      setError(null);
      const alerts = await inventoryService.getLowStockAlerts();
      return alerts;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải cảnh báo tồn kho';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getOutOfStock = async () => {
    try {
      setError(null);
      const outOfStock = await inventoryService.getOutOfStock();
      return outOfStock;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải sản phẩm hết hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const bulkUpdateInventory = async (updates) => {
    try {
      setError(null);
      const result = await inventoryService.bulkUpdateInventory(updates);
      await fetchInventory(); // Refresh inventory
      return result;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật hàng loạt';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getInventoryStats = async () => {
    try {
      setError(null);
      const stats = await inventoryService.getInventoryStats();
      return stats;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải thống kê tồn kho';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  return {
    inventory,
    loading,
    error,
    fetchInventory,
    getInventoryItem,
    updateStock,
    getStockMovements,
    getLowStockAlerts,
    getOutOfStock,
    bulkUpdateInventory,
    getInventoryStats,
    clearError
  };
};

export { useInventory };