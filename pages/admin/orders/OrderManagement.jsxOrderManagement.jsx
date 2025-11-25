import React, { useState, useEffect } from 'react';
import { useOrders } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  ShoppingCart, Search, Filter, Eye, Edit, Truck, 
  DollarSign, Calendar, User, Package 
} from 'lucide-react';
import DataTable from '@/components/UI/Tables/DataTable';
import SearchInput from '@/components/UI/Forms/SearchInput';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './OrderManagement.css';

const OrderManagement = () => {
  const { user: currentUser } = useAuth();
  const { 
    orders, 
    loading, 
    error,
    fetchOrders, 
    updateOrderStatus 
  } = useOrders();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.orderStatus === statusFilter;
    
    const matchesDate = dateFilter === 'all' || 
      (dateFilter === 'today' && isToday(new Date(order.orderDate))) ||
      (dateFilter === 'week' && isThisWeek(new Date(order.orderDate))) ||
      (dateFilter === 'month' && isThisMonth(new Date(order.orderDate)));

    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isThisWeek = (date) => {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const endOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 6));
    return date >= startOfWeek && date <= endOfWeek;
  };

  const isThisMonth = (date) => {
    const today = new Date();
    return date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
  };

  const statusOptions = [
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'Pending', label: 'Đang chờ' },
    { value: 'Confirmed', label: 'Đã xác nhận' },
    { value: 'Processing', label: 'Đang xử lý' },
    { value: 'Shipped', label: 'Đã giao hàng' },
    { value: 'Delivered', label: 'Đã giao' },
    { value: 'Cancelled', label: 'Đã hủy' }
  ];

  const dateOptions = [
    { value: 'all', label: 'Tất cả thời gian' },
    { value: 'today', label: 'Hôm nay' },
    { value: 'week', label: 'Tuần này' },
    { value: 'month', label: 'Tháng này' }
  ];

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'warning',
      Confirmed: 'info',
      Processing: 'primary',
      Shipped: 'success',
      Delivered: 'success',
      Cancelled: 'danger',
      Refunded: 'secondary'
    };
    return colors[status] || 'default';
  };

  const columns = [
    {
      key: 'orderNumber',
      header: 'Mã đơn hàng',
      render: (order) => (
        <div className="order-number">
          <strong>#{order.orderNumber}</strong>
          <div className="order-date">
            <Calendar size={12} />
            {new Date(order.orderDate).toLocaleDateString('vi-VN')}
          </div>
        </div>
      )
    },
    {
      key: 'customer',
      header: 'Khách hàng',
      render: (order) => (
        <div className="customer-info">
          <div className="customer-name">
            <User size={14} />
            {order.user?.firstName} {order.user?.lastName}
          </div>
          <div className="customer-email">{order.user?.email}</div>
        </div>
      )
    },
    {
      key: 'amount',
      header: 'Tổng tiền',
      render: (order) => (
        <div className="order-amount">
          <strong>{formatCurrency(order.finalAmount)}</strong>
          {order.discountAmount > 0 && (
            <div className="discount-badge">
              Giảm {formatCurrency(order.discountAmount)}
            </div>
          )}
        </div>
      )
    },
    {
      key: 'items',
      header: 'Sản phẩm',
      render: (order) => (
        <div className="order-items">
          <Package size={14} />
          {order.items?.length || 0} sản phẩm
        </div>
      )
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (order) => (
        <div className="status-cell">
          <select
            value={order.orderStatus}
            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
            className={`status-select status-select--${getStatusColor(order.orderStatus)}`}
          >
            {statusOptions.filter(opt => opt.value !== 'all').map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )
    },
    {
      key: 'payment',
      header: 'Thanh toán',
      render: (order) => (
        <div className="payment-info">
          <div className={`payment-status payment-status--${order.paymentStatus.toLowerCase()}`}>
            {order.paymentStatus === 'Paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}
          </div>
          <div className="payment-method">{order.paymentMethod}</div>
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Thao tác',
      render: (order) => (
        <div className="order-actions">
          <button className="btn-icon" title="Xem chi tiết">
            <Eye size={16} />
          </button>
          <button className="btn-icon" title="Cập nhật đơn hàng">
            <Edit size={16} />
          </button>
          {order.orderStatus === 'Shipped' && (
            <button className="btn-icon" title="Theo dõi vận chuyển">
              <Truck size={16} />
            </button>
          )}
        </div>
      )
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  return (
    <div className="order-management">
      <div className="order-management__header">
        <div className="page-title">
          <ShoppingCart size={32} />
          <div>
            <h1>Quản lý Đơn hàng</h1>
            <p>Quản lý tất cả đơn hàng trong hệ thống</p>
          </div>
        </div>
        
        <div className="order-stats">
          <div className="stat-card">
            <div className="stat-value">{orders.length}</div>
            <div className="stat-label">Tổng đơn hàng</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {formatCurrency(orders.reduce((sum, order) => sum + order.finalAmount, 0))}
            </div>
            <div className="stat-label">Tổng doanh thu</div>
          </div>
        </div>
      </div>

      {error && (
        <AlertMessage type="error" message={error} />
      )}

      <div className="order-management__toolbar">
        <div className="toolbar-left">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm kiếm theo mã đơn hàng, tên khách hàng..."
          />
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select 
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="filter-select"
          >
            {dateOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="toolbar-right">
          <button className="btn-secondary">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="order-management__content">
        <DataTable
          columns={columns}
          data={filteredOrders}
          loading={loading}
          emptyMessage="Không tìm thấy đơn hàng nào"
        />
      </div>
    </div>
  );
};

export default OrderManagement;