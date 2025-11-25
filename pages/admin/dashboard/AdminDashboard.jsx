import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Navigate } from 'react-router-dom'
import { 
  BookOpen, 
  Users, 
  ShoppingCart, 
  BarChart3,
  Package,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Settings
} from 'lucide-react'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const { user } = useAuth()

  // Redirect non-admin users
  if (user?.userType !== 'Admin') {
    return <Navigate to="/" replace />
  }

  const stats = [
    {
      title: 'Total Books',
      value: '1,247',
      change: '+12%',
      icon: BookOpen,
      color: 'blue'
    },
    {
      title: 'Total Users',
      value: '2,843',
      change: '+8%',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: '584',
      change: '+23%',
      icon: ShoppingCart,
      color: 'purple'
    },
    {
      title: 'Revenue',
      value: '$45,236',
      change: '+18%',
      icon: DollarSign,
      color: 'orange'
    }
  ]

  const recentOrders = [
    { id: 1, customer: 'Nguyễn Văn A', amount: '$89.99', status: 'Completed', date: '2024-01-15' },
    { id: 2, customer: 'Trần Thị B', amount: '$120.50', status: 'Processing', date: '2024-01-15' },
    { id: 3, customer: 'Lê Văn C', amount: '$45.25', status: 'Pending', date: '2024-01-14' },
    { id: 4, customer: 'Phạm Thị D', amount: '$200.00', status: 'Completed', date: '2024-01-14' },
    { id: 5, customer: 'Hoàng Văn E', amount: '$75.80', status: 'Shipped', date: '2024-01-13' }
  ]

  const inventoryAlerts = [
    { book: 'Introduction to Computer Science', stock: 3, threshold: 10 },
    { book: 'Data Structures & Algorithms', stock: 5, threshold: 10 },
    { book: 'Effective Java', stock: 2, threshold: 5 }
  ]

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {user?.firstName} {user?.lastName}. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="admin-dashboard__stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`admin-stat admin-stat--${stat.color}`}>
              <div className="admin-stat__icon">
                <Icon size={24} />
              </div>
              <div className="admin-stat__content">
                <h3 className="admin-stat__value">{stat.value}</h3>
                <p className="admin-stat__title">{stat.title}</p>
                <div className="admin-stat__change">
                  <TrendingUp size={14} />
                  <span>{stat.change} from last month</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="admin-dashboard__content">
        {/* Recent Orders */}
        <div className="admin-dashboard__card">
          <div className="admin-dashboard__card-header">
            <h2>Recent Orders</h2>
            <button className="admin-dashboard__view-all">View All</button>
          </div>
          <div className="admin-dashboard__card-content">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.amount}</td>
                    <td>
                      <span className={`status status--${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="admin-dashboard__card">
          <div className="admin-dashboard__card-header">
            <h2>Inventory Alerts</h2>
            <AlertCircle size={20} color="#e74c3c" />
          </div>
          <div className="admin-dashboard__card-content">
            {inventoryAlerts.map((alert, index) => (
              <div key={index} className="inventory-alert">
                <div className="inventory-alert__info">
                  <h4>{alert.book}</h4>
                  <p>Current stock: {alert.stock}</p>
                </div>
                <div className="inventory-alert__action">
                  <button className="btn btn--small btn--primary">Reorder</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="admin-dashboard__card">
          <div className="admin-dashboard__card-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="admin-dashboard__card-content">
            <div className="quick-actions">
              <button className="quick-action">
                <Package size={20} />
                <span>Add New Book</span>
              </button>
              <button className="quick-action">
                <Users size={20} />
                <span>Manage Users</span>
              </button>
              <button className="quick-action">
                <BarChart3 size={20} />
                <span>View Reports</span>
              </button>
              <button className="quick-action">
                <Settings size={20} />
                <span>System Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard