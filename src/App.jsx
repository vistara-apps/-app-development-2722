import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import InsightsPanel from './components/InsightsPanel'
import MetricsOverview from './components/MetricsOverview'
import AIConfigurationModal from './components/AIConfigurationModal'
import { mockData } from './data/mockData'

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showAIModal, setShowAIModal] = useState(false)
  const [activeTab, setActiveTab] = useState('insights')

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        onOpenAIModal={() => setShowAIModal(true)}
      />
      
      <DashboardLayout 
        sidebarCollapsed={sidebarCollapsed}
        sidebar={
          <Sidebar 
            collapsed={sidebarCollapsed}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        }
        content={
          <div className="p-lg space-y-lg">
            <MetricsOverview metrics={mockData.metrics} />
            <InsightsPanel insights={mockData.insights} />
          </div>
        }
      />

      {showAIModal && (
        <AIConfigurationModal onClose={() => setShowAIModal(false)} />
      )}
    </div>
  )
}

export default App