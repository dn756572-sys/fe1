import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrders } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  ArrowLeft, Printer, Mail, Truck, Edit, Save,
  User, MapPin, Calendar, Package, DollarSign,
  CreditCard, Phone, Clock, CheckCircle, XCircle
} from 'lucide-react';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './OrderDetailsAdmin.css';

const OrderDetailsAdmin = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { 
    getOrderById, 
    updateOrderStatus,
    loading, 
    error 
  } = useOrders();
  
  const [order, setOrder] = useState(null);
  const [statusHistory, setStatusHistory] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    loadOrderDetails();
  }, [id]);

  const loadOrderDetails = async () => {
    try {
      const orderData = await getOrderById(id);
      setOrder(orderData);
      // Mock status history - replace with actual API call
      setStatusHistory([
        {
          id: 1,
          status: 'Pending',
          timestamp: new Date(orderData.orderDate),
          notes: 'Đơn hàng được tạo'
        },
        {
          id: 2,
          status: 'Confirmed',
          timestamp: new Date(orderData.orderDate).setHours(2),
          notes: 'Đơn hàng đã được xác nhận'
        }
      ]);
    } catch (error) {
      console.error('Error loading order details:', error);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      setIsSubmitting(true);
      await updateOrderStatus(id, newStatus);
      await loadOrderDetails(); // Reload order details
    } catch (error) {
      console.error('Error updating order status:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveNotes = async () => {
    try {
      setIsSubmitting(true);
      // TODO: Implement notes update
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving notes:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const getStatusIcon = (status) => {
    const icons = {
      Pending: <Clock size={16} />,
      Confirmed: <CheckCircle size={16} />,
      Processing: <Package size={16} />,
      Shipped: <Truck size={16} />,
      Delivered: <CheckCircle size={16} />,
      Cancelled: <XCircle size={16} />
    };
    return icons[status] || <Clock size={16} />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!order) {
    return (
      <div className="order-details-admin">
        <div className="loading">Đang tải thông tin đơn hàng...</div>
      </div>
    );
  }

  return (
    <div className="order-details-admin">
      <div className="order-details-admin__header">
        <div className="header-left">
          <button 
            className="back-button"
            onClick={() => navigate('/admin/orders')}
          >
            <ArrowLeft size={20} />
          </button>
          
          <div className="order-title">
            <h1>Đơn hàng #{order.orderNumber}</h1>
            <p>Đặt ngày {formatDate(order.orderDate)}</p>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn-secondary">
            <Printer size={16} />
            In hóa đơn
          </button>
          <button className="btn-secondary">
            <Mail size={16} />
            Gửi email
          </button>
          <PrimaryButton>
            <Edit size={16} />
            Chỉnh sửa
          </PrimaryButton>
        </div>
      </div>

      {error && (
        <AlertMessage type="error" message={error} />
      )}

      <div className="order-details-admin__content">
        {/* Order Summary */}
        <div className="order-summary">
          <div className="summary-card">
            <div className="summary-header">
              <h3>Thông tin đơn hàng</h3>
              <span className={`status-badge status-badge--${getStatusColor(order.orderStatus)}`}>
                {getStatusIcon(order.orderStatus)}
                {order.orderStatus}
              </span>
            </div>
            
            <div className="summary-grid">
              <div className="summary-item">
                <span className="label">Mã đơn hàng:</span>
                <span className="value">#{order.orderNumber}</span>
              </div>
              <div className="summary-item">
                <span className="label">Ngày đặt:</span>
                <span className="value">{formatDate(order.orderDate)}</span>
              </div>
              <div className="summary-item">
                <span className="label">Trạng thái:</span>
                <div className="value">
                  <select
                    value={order.orderStatus}
                    onChange={(e) => handleStatusUpdate(e.target.value)}
                    disabled={isSubmitting}
                    className={`status-select status-select--${getStatusColor(order.orderStatus)}`}
                  >
                    <option value="Pending">Đang chờ</option>
                    <option value="Confirmed">Đã xác nhận</option>
                    <option value="Processing">Đang xử lý</option>
                    <option value="Shipped">Đã giao hàng</option>
                    <option value="Delivered">Đã giao</option>
                    <option value="Cancelled">Đã hủy</option>
                  </select>
                </div>
              </div>
              {order.estimatedDelivery && (
                <div className="summary-item">
                  <span className="label">Dự kiến giao:</span>
                  <span className="value">{formatDate(order.estimatedDelivery)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Customer Information */}
          <div className="summary-card">
            <div className="summary-header">
              <h3>Thông tin khách hàng</h3>
              <User size={20} />
            </div>
            
            <div className="customer-info">
              <div className="customer-details">
                <h4>{order.user?.firstName} {order.user?.lastName}</h4>
                <p>
                  <Mail size={14} />
                  {order.user?.email}
                </p>
                {order.user?.phone && (
                  <p>
                    <Phone size={14} />
                    {order.user.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="summary-card">
            <div className="summary-header">
              <h3>Địa chỉ giao hàng</h3>
              <MapPin size={20} />
            </div>
            
            <div className="address-info">
              <p><strong>{order.shippingAddress?.fullName}</strong></p>
              <p>{order.shippingAddress?.addressLine1}</p>
              {order.shippingAddress?.addressLine2 && (
                <p>{order.shippingAddress.addressLine2}</p>
              )}
              <p>
                {order.shippingAddress?.city}, {order.shippingAddress?.state}
              </p>
              <p>{order.shippingAddress?.country} - {order.shippingAddress?.postalCode}</p>
              {order.shippingAddress?.phone && (
                <p>
                  <Phone size={14} />
                  {order.shippingAddress.phone}
                </p>
              )}
            </div>
          </div>

          {/* Payment Information */}
          <div className="summary-card">
            <div className="summary-header">
              <h3>Thanh toán</h3>
              <CreditCard size={20} />
            </div>
            
            <div className="payment-info">
              <div className="payment-details">
                <div className="payment-status">
                  <span className={`status status--${order.paymentStatus.toLowerCase()}`}>
                    {order.paymentStatus === 'Paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                  </span>
                </div>
                <p>Phương thức: {order.paymentMethod}</p>
                {order.transactionID && (
                  <p>Mã giao dịch: {order.transactionID}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="order-items-section">
          <div className="section-header">
            <h3>Chi tiết sản phẩm</h3>
          </div>
          
          <div className="order-items-table">
            <table>
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Giá</th>
                  <th>Số lượng</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <div className="product-info">
                        <div className="product-image">
                          {item.book?.coverImageURL ? (
                            <img src={item.book.coverImageURL} alt={item.book.title} />
                          ) : (
                            <Package size={24} />
                          )}
                        </div>
                        <div className="product-details">
                          <h4>{item.book?.title}</h4>
                          <p>ISBN: {item.book?.isbn13}</p>
                          <p>Loại: {item.variant?.variantType}</p>
                        </div>
                      </div>
                    </td>
                    <td>{formatCurrency(item.unitPrice)}</td>
                    <td>{item.quantity}</td>
                    <td>{formatCurrency(item.totalPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Totals */}
        <div className="order-totals">
          <div className="totals-grid">
            <div className="total-item">
              <span>Tổng tiền hàng:</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="total-item discount">
                <span>Giảm giá:</span>
                <span>-{formatCurrency(order.discountAmount)}</span>
              </div>
            )}
            <div className="total-item">
              <span>Phí vận chuyển:</span>
              <span>{formatCurrency(order.shippingAmount)}</span>
            </div>
            <div className="total-item">
              <span>Thuế (VAT):</span>
              <span>{formatCurrency(order.taxAmount)}</span>
            </div>
            <div className="total-item final">
              <span>Tổng thanh toán:</span>
              <span>{formatCurrency(order.finalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Status History */}
        <div className="status-history">
          <div className="section-header">
            <h3>Lịch sử trạng thái</h3>
          </div>
          
          <div className="timeline">
            {statusHistory.map((history, index) => (
              <div key={history.id} className="timeline-item">
                <div className="timeline-marker">
                  <div className={`marker marker--${getStatusColor(history.status)}`}>
                    {getStatusIcon(history.status)}
                  </div>
                  {index < statusHistory.length - 1 && <div className="timeline-line"></div>}
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <span className={`status status--${getStatusColor(history.status)}`}>
                      {history.status}
                    </span>
                    <span className="timeline-date">
                      {formatDate(history.timestamp)}
                    </span>
                  </div>
                  <p className="timeline-notes">{history.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admin Notes */}
        <div className="admin-notes">
          <div className="section-header">
            <h3>Ghi chú quản trị</h3>
            {!isEditing ? (
              <button 
                className="btn-secondary"
                onClick={() => setIsEditing(true)}
              >
                <Edit size={16} />
                Chỉnh sửa
              </button>
            ) : (
              <button 
                className="btn-primary"
                onClick={handleSaveNotes}
                disabled={isSubmitting}
              >
                <Save size={16} />
                {isSubmitting ? 'Đang lưu...' : 'Lưu'}
              </button>
            )}
          </div>
          
          {isEditing ? (
            <textarea
              className="notes-editor"
              placeholder="Thêm ghi chú về đơn hàng..."
              defaultValue={order.notes || ''}
              rows={4}
            />
          ) : (
            <div className="notes-display">
              {order.notes ? (
                <p>{order.notes}</p>
              ) : (
                <p className="no-notes">Chưa có ghi chú</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsAdmin;