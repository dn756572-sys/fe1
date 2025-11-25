import { useState, useEffect } from 'react';
import orderService from '@/services/orderService';

const useOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrders = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getOrders(params);
      setOrders(data.orders || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi tải danh sách đơn hàng');
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getOrderById = async (id) => {
    try {
      setError(null);
      const order = await orderService.getOrderById(id);
      return order;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải thông tin đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const createOrder = async (orderData) => {
    try {
      setError(null);
      const newOrder = await orderService.createOrder(orderData);
      setOrders(prev => [...prev, newOrder]);
      return newOrder;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tạo đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateOrder = async (id, orderData) => {
    try {
      setError(null);
      const updatedOrder = await orderService.updateOrder(id, orderData);
      setOrders(prev => prev.map(order => 
        order.id === parseInt(id) ? { ...order, ...updatedOrder } : order
      ));
      return updatedOrder;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      setError(null);
      const updatedOrder = await orderService.updateOrderStatus(id, status);
      setOrders(prev => prev.map(order => 
        order.id === parseInt(id) ? { ...order, ...updatedOrder } : order
      ));
      return updatedOrder;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi cập nhật trạng thái đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const deleteOrder = async (id) => {
    try {
      setError(null);
      await orderService.deleteOrder(id);
      setOrders(prev => prev.filter(order => order.id !== parseInt(id)));
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi xóa đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  const getOrderStats = async () => {
    try {
      setError(null);
      const stats = await orderService.getOrderStats();
      return stats;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Lỗi khi tải thống kê đơn hàng';
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  // Clear error
  const clearError = () => setError(null);

  return {
    orders,
    loading,
    error,
    fetchOrders,
    getOrderById,
    createOrder,
    updateOrder,
    updateOrderStatus,
    deleteOrder,
    getOrderStats,
    clearError
  };
};

export { useOrders };