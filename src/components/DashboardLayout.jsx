import React from 'react'

const DashboardLayout = ({ sidebarCollapsed, sidebar, content }) => {
  return (
    <div className="flex h-screen pt-16">
      <div 
        className={`
          bg-surface border-r border-gray-200 transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? 'w-16' : 'w-64'}
        `}
      >
        {sidebar}
      </div>
      
      <div className="flex-1 overflow-auto">
        {content}
      </div>
    </div>
  )
}

export default DashboardLayout