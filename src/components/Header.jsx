import React from 'react'
import { Menu, Settings, Bell, User } from 'lucide-react'

const Header = ({ onToggleSidebar, onOpenAIModal }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-gray-200 h-16">
      <div className="flex items-center justify-between h-full px-lg">
        <div className="flex items-center space-x-md">
          <button 
            onClick={onToggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="headline text-text">PulseLens</h1>
          </div>
        </div>

        <div className="flex items-center space-x-sm">
          <button 
            onClick={onOpenAIModal}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Settings size={16} />
            <span className="caption">AI Config</span>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full"></span>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header