import React from 'react'
import { AlertTriangle, TrendingUp, Zap, Brain } from 'lucide-react'

const InsightCard = ({ insight, isSelected, onClick }) => {
  const getVariantStyles = (type) => {
    switch (type) {
      case 'anomaly':
        return 'border-l-4 border-l-destructive bg-red-50'
      case 'recommendation':
        return 'border-l-4 border-l-primary bg-blue-50'
      case 'simulation':
        return 'border-l-4 border-l-accent bg-yellow-50'
      default:
        return 'border-l-4 border-l-gray-300 bg-gray-50'
    }
  }

  const getIcon = (type) => {
    switch (type) {
      case 'anomaly': return AlertTriangle
      case 'recommendation': return TrendingUp
      case 'simulation': return Zap
      default: return Brain
    }
  }

  const Icon = getIcon(insight.type)

  return (
    <div 
      onClick={onClick}
      className={`
        bg-surface rounded-xl p-lg shadow-md border border-gray-200 cursor-pointer
        transition-all duration-200 hover:shadow-lg
        ${getVariantStyles(insight.type)}
        ${isSelected ? 'ring-2 ring-primary' : ''}
      `}
    >
      <div className="flex items-start space-x-md">
        <div className="p-2 bg-white rounded-lg">
          <Icon size={20} className="text-gray-700" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="subheadline truncate">{insight.title}</h3>
            <div className="flex items-center space-x-2">
              <span className="caption px-2 py-1 bg-white rounded-md">
                {Math.round(insight.confidenceScore * 100)}% confidence
              </span>
              <span className={`
                caption px-2 py-1 rounded-md
                ${insight.priority === 'high' ? 'bg-red-100 text-red-800' : 
                  insight.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-green-100 text-green-800'}
              `}>
                {insight.priority}
              </span>
            </div>
          </div>
          
          <p className="body text-muted mb-md">{insight.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex space-x-4">
              <span className="caption text-muted">
                Sources: {insight.dataSources.join(', ')}
              </span>
            </div>
            
            <span className="caption text-muted">
              {new Date(insight.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InsightCard