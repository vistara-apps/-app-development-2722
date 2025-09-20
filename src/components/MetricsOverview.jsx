import React from 'react'
import { ArrowUp, ArrowDown, TrendingUp, Users, DollarSign, Target } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts'

const MetricsOverview = ({ metrics }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'revenue': return DollarSign
      case 'users': return Users
      case 'conversion': return Target
      default: return TrendingUp
    }
  }

  const getTrendIcon = (trend) => {
    return trend > 0 ? ArrowUp : ArrowDown
  }

  const getTrendColor = (trend) => {
    return trend > 0 ? 'text-green-600' : 'text-destructive'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
      {metrics.map((metric) => {
        const Icon = getIcon(metric.type)
        const TrendIcon = getTrendIcon(metric.trend)
        
        return (
          <div key={metric.id} className="bg-surface rounded-xl p-lg shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="caption text-muted">{metric.label}</h3>
              </div>
              
              <div className={`flex items-center space-x-1 ${getTrendColor(metric.trend)}`}>
                <TrendIcon size={16} />
                <span className="caption">{Math.abs(metric.trend)}%</span>
              </div>
            </div>
            
            <div className="mb-md">
              <p className="headline">{metric.value}</p>
              <p className="caption text-muted">vs last period</p>
            </div>
            
            <div className="h-16">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metric.chartData}>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={metric.trend > 0 ? '#10b981' : '#ef4444'}
                    fill={metric.trend > 0 ? '#10b981' : '#ef4444'}
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MetricsOverview