import React, { useState, useEffect } from 'react';
import { useInventory } from '@/hooks/useInventory';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Package, Search, Filter, Plus, Edit, AlertTriangle,
  TrendingUp, TrendingDown, RefreshCw, Download
} from 'lucide-react';
import DataTable from '@/components/UI/Tables/DataTable';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import SearchInput from '@/components/UI/Forms/SearchInput';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './InventoryManagement.css';

const InventoryManagement = () => {
  const { user: currentUser } = useAuth();
  const { 
    inventory, 
    loading, 
    error,
    fetchInventory, 
    updateStock,
    getLowStockAlerts 
  } = useInventory();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [alerts, setAlerts] = useState([]);

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    loadInventory();
    loadAlerts();
  }, []);

  const loadInventory = async () => {
    await fetchInventory();
  };

  const loadAlerts = async () => {
    try {
      const alertData = await getLowStockAlerts();
      setAlerts(alertData);
    } catch (error) {
      console.error('Error loading alerts:', error);
    }
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = 
      item.book?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.book?.isbn13?.includes(searchTerm) ||
      item.variantType?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStock = 
      stockFilter === 'all' ||
      (stockFilter === 'low' && item.stockQuantity <= item.reorderLevel) ||
      (stockFilter === 'out' && item.stockQuantity === 0) ||
      (stockFilter === 'healthy' && item.stockQuantity > item.reorderLevel);

    return matchesSearch && matchesStock;
  });

  const handleStockUpdate = async (variantId, newQuantity) => {
    try {
      await updateStock(variantId, newQuantity);
      await loadInventory(); // Reload inventory
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  const getStockStatus = (item) => {
    if (item.stockQuantity === 0) {
      return { status: 'out', label: 'Hết hàng', color: 'danger' };
    } else if (item.stockQuantity <= item.reorderLevel) {
      return { status: 'low', label: 'Sắp hết', color: 'warning' };
    } else if (item.stockQuantity >= item.maxStockLevel * 0.8) {
      return { status: 'high', label: 'Tồn kho cao', color: 'info' };
    } else {
      return { status: 'healthy', label: 'Bình thường', color: 'success' };
    }
  };

  const columns = [
    {
      key: 'book',
      header: 'Sản phẩm',
      render: (item) => (
        <div className="inventory-item">
          <div className="item-image">
            {item.book?.coverImageURL ? (
              <img src={item.book.coverImageURL} alt={item.book.title} />
            ) : (
              <Package size={24} />
            )}
          </div>
          <div className="item-details">
            <div className="item-title">{item.book?.title}</div>
            <div className="item-meta">
              <span>ISBN: {item.book?.isbn13}</span>
              <span>•</span>
              <span>Loại: {item.variantType}</span>
              {item.condition && (
                <>
                  <span>•</span>
                  <span>Tình trạng: {item.condition}</span>
                </>
              )}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'price',
      header: 'Giá',
      render: (item) => (
        <div className="price-info">
          {item.price && (
            <div className="current-price">{formatCurrency(item.price)}</div>
          )}
          {item.rentalPrice && (
            <div className="rental-price">
              Thuê: {formatCurrency(item.rentalPrice)}/{item.rentalPeriod} ngày
            </div>
          )}
        </div>
      )
    },
    {
      key: 'stock',
      header: 'Tồn kho',
      render: (item) => {
        const stockStatus = getStockStatus(item);
        return (
          <div className="stock-info">
            <div className="stock-quantity">
              <span className={`stock-value stock-value--${stockStatus.color}`}>
                {item.stockQuantity}
              </span>
              <span className="stock-label">trong kho</span>
            </div>
            <div className="stock-limits">
              <small>Đặt lại: {item.reorderLevel}</small>
              <small>Tối đa: {item.maxStockLevel}</small>
            </div>
          </div>
        );
      }
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (item) => {
        const stockStatus = getStockStatus(item);
        return (
          <div className="stock-status">
            <span className={`status status--${stockStatus.color}`}>
              {stockStatus.label}
            </span>
            {stockStatus.status === 'low' && (
              <AlertTriangle size={14} color="#f59e0b" />
            )}
            {stockStatus.status === 'out' && (
              <AlertTriangle size={14} color="#ef4444" />
            )}
          </div>
        );
      }
    },
    {
      key: 'availability',
      header: 'Khả dụng',
      render: (item) => (
        <div className="availability">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={item.isAvailable}
              onChange={() => handleStockUpdate(item.variantID, item.stockQuantity)}
            />
            <span className="toggle-slider"></span>
          </label>
          <span className="availability-text">
            {item.isAvailable ? 'Đang bán' : 'Ngừng bán'}
          </span>
        </div>
      )
    },
    {
      key: 'actions',
      header: 'Thao tác',
      render: (item) => (
        <div className="inventory-actions">
          <button 
            className="btn-icon"
            onClick={() => handleStockUpdate(item.variantID, item.stockQuantity + 1)}
            title="Tăng tồn kho"
          >
            <TrendingUp size={16} />
          </button>
          <button 
            className="btn-icon"
            onClick={() => handleStockUpdate(item.variantID, Math.max(0, item.stockQuantity - 1))}
            title="Giảm tồn kho"
          >
            <TrendingDown size={16} />
          </button>
          <button className="btn-icon" title="Chỉnh sửa">
            <Edit size={16} />
          </button>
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

  const inventoryStats = {
    totalItems: inventory.length,
    outOfStock: inventory.filter(item => item.stockQuantity === 0).length,
    lowStock: inventory.filter(item => item.stockQuantity > 0 && item.stockQuantity <= item.reorderLevel).length,
    totalValue: inventory.reduce((sum, item) => sum + (item.price * item.stockQuantity), 0)
  };

  return (
    <div className="inventory-management">
      <div className="inventory-management__header">
        <div className="page-title">
          <Package size={32} />
          <div>
            <h1>Quản lý Tồn kho</h1>
            <p>Theo dõi và quản lý tồn kho sản phẩm</p>
          </div>
        </div>
        
        <div className="header-actions">
          <PrimaryButton>
            <Plus size={16} />
            Nhập kho
          </PrimaryButton>
        </div>
      </div>

      {error && (
        <AlertMessage type="error" message={error} />
      )}

      {/* Inventory Stats */}
      <div className="inventory-stats">
        <div className="stat-card">
          <div className="stat-icon stat-icon--total">
            <Package size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{inventoryStats.totalItems}</div>
            <div className="stat-label">Tổng sản phẩm</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon stat-icon--warning">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{inventoryStats.lowStock}</div>
            <div className="stat-label">Sắp hết hàng</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon stat-icon--danger">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{inventoryStats.outOfStock}</div>
            <div className="stat-label">Hết hàng</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon stat-icon--success">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(inventoryStats.totalValue)}</div>
            <div className="stat-label">Tổng giá trị</div>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {alerts.length > 0 && (
        <div className="alerts-section">
          <div className="alerts-header">
            <h3>
              <AlertTriangle size={20} />
              Cảnh báo tồn kho thấp
            </h3>
            <span className="alerts-count">{alerts.length} cảnh báo</span>
          </div>
          
          <div className="alerts-grid">
            {alerts.slice(0, 5).map((alert, index) => (
              <div key={index} className="alert-card">
                <div className="alert-icon">
                  <AlertTriangle size={20} />
                </div>
                <div className="alert-content">
                  <h4>{alert.book?.title}</h4>
                  <p>Tồn kho: {alert.currentStock} (Ngưỡng: {alert.threshold})</p>
                </div>
                <button className="btn-primary btn-small">
                  Đặt hàng
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="inventory-management__toolbar">
        <div className="toolbar-left">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm kiếm theo tên sách, ISBN, loại..."
          />
          
          <select 
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="healthy">Tồn kho tốt</option>
            <option value="low">Sắp hết hàng</option>
            <option value="out">Hết hàng</option>
          </select>
        </div>

        <div className="toolbar-right">
          <button 
            className="btn-secondary"
            onClick={loadInventory}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Làm mới
          </button>
          <button className="btn-secondary">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="inventory-management__content">
        <DataTable
          columns={columns}
          data={filteredInventory}
          loading={loading}
          emptyMessage="Không tìm thấy sản phẩm nào"
        />
      </div>
    </div>
  );
};

export default InventoryManagement;