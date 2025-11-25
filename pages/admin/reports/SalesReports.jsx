import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  BarChart3, Download, Filter, Calendar, DollarSign,
  ShoppingCart, Users, TrendingUp, TrendingDown
} from 'lucide-react';
import PrimaryButton from '@/components/UI/Buttons/PrimaryButton';
import AlertMessage from '@/components/UI/Feedback/AlertMessage';
import './SalesReports.css';

const SalesReports = () => {
  const { user: currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });
  const [reportType, setReportType] = useState('daily');

  // Redirect non-admin users
  if (currentUser?.userType !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  // Mock data - replace with actual API calls
  const salesData = {
    summary: {
      totalRevenue: 45236000,
      totalOrders: 584,
      averageOrderValue: 77459,
      conversionRate: 3.2,
      revenueChange: 18,
      ordersChange: 23
    },
    dailyData: [
      { date: '2024-01-01', revenue: 1200000, orders: 15 },
      { date: '2024-01-02', revenue: 1850000, orders: 22 },
      { date: '2024-01-03', revenue: 950000, orders: 12 },
      { date: '2024-01-04', revenue: 2100000, orders: 25 },
      { date: '2024-01-05', revenue: 1650000, orders: 18 },
      { date: '2024-01-06', revenue: 2300000, orders: 28 },
      { date: '2024-01-07', revenue: 1950000, orders: 23 }
    ],
    topProducts: [
      { name: 'Introduction to Computer Science', revenue: 4500000, units: 45 },
      { name: 'Data Structures & Algorithms', revenue: 3800000, units: 32 },
      { name: 'Effective Java', revenue: 3200000, units: 18 },
      { name: 'Modern Physics', revenue: 2800000, units: 22 },
      { name: 'Business Management', revenue: 2500000, units: 28 }
    ],
    categories: [
      { name: 'Computer Science', revenue: 12500000, percentage: 35 },
      { name: 'Mathematics', revenue: 8500000, percentage: 24 },
      { name: 'Physics', revenue: 6800000, percentage: 19 },
      { name: 'Business', revenue: 5500000, percentage: 15 },
      { name: 'Other', revenue: 2340000, percentage: 7 }
    ]
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const formatNumber = (number) => {
    return new Intl.NumberFormat('vi-VN').format(number);
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      // TODO: Implement API call to generate report
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (err) {
      setError('Lỗi khi tạo báo cáo');
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    // TODO: Implement export functionality
    console.log('Exporting report...');
  };

  return (
    <div className="sales-reports">
      <div className="sales-reports__header">
        <div className="page-title">
          <BarChart3 size={32} />
          <div>
            <h1>Báo cáo Doanh thu</h1>
            <p>Phân tích hiệu suất bán hàng và doanh thu</p>
          </div>
        </div>
        
        <div className="header-actions">
          <button className="btn-secondary" onClick={exportReport}>
            <Download size={16} />
            Export PDF
          </button>
          <PrimaryButton onClick={generateReport} disabled={loading}>
            <Filter size={16} />
            {loading ? 'Đang tạo...' : 'Tạo báo cáo'}
          </PrimaryButton>
        </div>
      </div>

      {error && (
        <AlertMessage type="error" message={error} />
      )}

      {/* Report Controls */}
      <div className="report-controls">
        <div className="control-group">
          <label>Loại báo cáo</label>
          <select 
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="control-select"
          >
            <option value="daily">Theo ngày</option>
            <option value="weekly">Theo tuần</option>
            <option value="monthly">Theo tháng</option>
            <option value="yearly">Theo năm</option>
          </select>
        </div>

        <div className="control-group">
          <label>Từ ngày</label>
          <input
            type="date"
            value={dateRange.startDate}
            onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
            className="control-input"
          />
        </div>

        <div className="control-group">
          <label>Đến ngày</label>
          <input
            type="date"
            value={dateRange.endDate}
            onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
            className="control-input"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card revenue">
          <div className="card-icon">
            <DollarSign size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">{formatCurrency(salesData.summary.totalRevenue)}</div>
            <div className="card-label">Tổng doanh thu</div>
            <div className="card-change positive">
              <TrendingUp size={14} />
              +{salesData.summary.revenueChange}%
            </div>
          </div>
        </div>

        <div className="summary-card orders">
          <div className="card-icon">
            <ShoppingCart size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">{formatNumber(salesData.summary.totalOrders)}</div>
            <div className="card-label">Tổng đơn hàng</div>
            <div className="card-change positive">
              <TrendingUp size={14} />
              +{salesData.summary.ordersChange}%
            </div>
          </div>
        </div>

        <div className="summary-card average">
          <div className="card-icon">
            <Users size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">{formatCurrency(salesData.summary.averageOrderValue)}</div>
            <div className="card-label">Giá trị đơn trung bình</div>
            <div className="card-change positive">
              <TrendingUp size={14} />
              +5.2%
            </div>
          </div>
        </div>

        <div className="summary-card conversion">
          <div className="card-icon">
            <TrendingUp size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">{salesData.summary.conversionRate}%</div>
            <div className="card-label">Tỷ lệ chuyển đổi</div>
            <div className="card-change positive">
              <TrendingUp size={14} />
              +0.8%
            </div>
          </div>
        </div>
      </div>

      <div className="reports-grid">
        {/* Revenue Chart */}
        <div className="report-card">
          <div className="report-card__header">
            <h3>Doanh thu theo thời gian</h3>
          </div>
          <div className="report-card__content">
            <div className="chart-placeholder">
              <BarChart3 size={48} />
              <p>Biểu đồ doanh thu sẽ hiển thị ở đây</p>
              <small>Dữ liệu từ {dateRange.startDate} đến {dateRange.endDate}</small>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="report-card">
          <div className="report-card__header">
            <h3>Sản phẩm bán chạy</h3>
          </div>
          <div className="report-card__content">
            <div className="products-list">
              {salesData.topProducts.map((product, index) => (
                <div key={index} className="product-item">
                  <div className="product-rank">#{index + 1}</div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-stats">
                      <span>{formatCurrency(product.revenue)}</span>
                      <span>•</span>
                      <span>{formatNumber(product.units)} units</span>
                    </div>
                  </div>
                  <div className="product-revenue">
                    {formatCurrency(product.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Categories Breakdown */}
        <div className="report-card">
          <div className="report-card__header">
            <h3>Doanh thu theo danh mục</h3>
          </div>
          <div className="report-card__content">
            <div className="categories-list">
              {salesData.categories.map((category, index) => (
                <div key={index} className="category-item">
                  <div className="category-header">
                    <span className="category-name">{category.name}</span>
                    <span className="category-percentage">{category.percentage}%</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-progress"
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                  <div className="category-revenue">
                    {formatCurrency(category.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Sales Table */}
        <div className="report-card full-width">
          <div className="report-card__header">
            <h3>Chi tiết doanh thu hàng ngày</h3>
          </div>
          <div className="report-card__content">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Doanh thu</th>
                  <th>Số đơn hàng</th>
                  <th>Đơn trung bình</th>
                  <th>So với ngày trước</th>
                </tr>
              </thead>
              <tbody>
                {salesData.dailyData.map((day, index) => (
                  <tr key={index}>
                    <td>{new Date(day.date).toLocaleDateString('vi-VN')}</td>
                    <td className="revenue-cell">{formatCurrency(day.revenue)}</td>
                    <td>{day.orders} đơn</td>
                    <td>{formatCurrency(day.revenue / day.orders)}</td>
                    <td className="change-cell positive">
                      <TrendingUp size={12} />
                      +12.5%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReports;