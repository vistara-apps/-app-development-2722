import React from 'react'
import { BarChart3, Lightbulb, Zap, Users, Database, TrendingUp } from 'lucide-react'

const sidebarItems = [
  { id: 'insights', label: 'AI Insights', icon: Lightbulb },
  { id: 'metrics', label: 'Metrics', icon: BarChart3 },
  { id: 'playbooks', label: 'Playbooks', icon: Zap },
  { id: 'experiments', label: 'Experiments', icon: TrendingUp },
  { id: 'integrations', label: 'Integrations', icon: Database },
  { id: 'team', label: 'Team', icon: Users },
]

const Sidebar = ({ collapsed, activeTab, onTabChange }) => {
  return (
    <nav className="p-md h-full">
      <div className="space-y-sm">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-muted hover:bg-gray-100 hover:text-text'
                }
                ${collapsed ? 'justify-center' : 'justify-start'}
              `}
            >
              <Icon size={20} />
              {!collapsed && (
                <span className="caption">{item.label}</span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default Sidebar