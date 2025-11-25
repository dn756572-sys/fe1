import React from 'react'
import { TrendingUp, Users, BookOpen, DollarSign } from 'lucide-react'
import './StatsOverview.css'

const StatsOverview = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,426',
      change: '+12.4%',
      trend: 'up',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Total Students',
      value: '2,843',
      change: '+3.2%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Books Sold',
      value: '1,428',
      change: '+8.1%',
      trend: 'up',
      icon: BookOpen,
      color: 'purple'
    },
    {
      title: 'Growth Rate',
      value: '24.3%',
      change: '+4.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange'
    }
  ]

  return (
    <div className="stats-overview">
      <div className="stats-overview__grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="stats-overview__card">
              <div className="stats-overview__card-header">
                <div className={`stats-overview__icon stats-overview__icon--${stat.color}`}>
                  <Icon size={20} />
                </div>
                <div className={`stats-overview__trend stats-overview__trend--${stat.trend}`}>
                  {stat.change}
                </div>
              </div>
              
              <div className="stats-overview__card-content">
                <h3 className="stats-overview__value">{stat.value}</h3>
                <p className="stats-overview__title">{stat.title}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StatsOverview