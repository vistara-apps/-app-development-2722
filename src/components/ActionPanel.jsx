import React, { useState } from 'react'
import { Play, Share, BookOpen, Simulator } from 'lucide-react'

const ActionPanel = ({ insight }) => {
  const [activeTab, setActiveTab] = useState('recommendation')

  if (!insight) {
    return (
      <div className="bg-surface rounded-xl p-lg shadow-md border border-gray-200">
        <div className="text-center py-xl">
          <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-md flex items-center justify-center">
            <Brain size={24} className="text-muted" />
          </div>
          <h3 className="subheadline mb-2">Select an Insight</h3>
          <p className="body text-muted">Choose an insight to see recommended actions and simulations.</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'recommendation', label: 'Actions', icon: Play },
    { id: 'simulation', label: 'Simulate', icon: Simulator },
    { id: 'playbook', label: 'Playbook', icon: BookOpen },
  ]

  return (
    <div className="bg-surface rounded-xl p-lg shadow-md border border-gray-200">
      <div className="flex items-center justify-between mb-lg">
        <h3 className="subheadline">Action Center</h3>
        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <Share size={16} />
        </button>
      </div>

      <div className="flex space-x-1 mb-lg bg-gray-100 rounded-lg p-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md transition-all
                ${activeTab === tab.id 
                  ? 'bg-white shadow-sm text-primary' 
                  : 'text-muted hover:text-text'
                }
              `}
            >
              <Icon size={16} />
              <span className="caption">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {activeTab === 'recommendation' && (
        <div className="space-y-md">
          <div className="p-md bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="caption font-semibold mb-2">Recommended Action</h4>
            <p className="body text-sm">{insight.recommendation}</p>
          </div>
          
          <div className="space-y-2">
            <button className="w-full bg-primary text-white py-3 rounded-lg caption font-medium hover:bg-primary/90">
              Execute Action
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-lg caption hover:bg-gray-50">
              Schedule for Later
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-lg caption hover:bg-gray-50">
              Send to Team
            </button>
          </div>
        </div>
      )}

      {activeTab === 'simulation' && (
        <div className="space-y-md">
          <div className="p-md bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="caption font-semibold mb-2">Predicted Impact</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="body text-sm">Expected ROI:</span>
                <span className="body text-sm font-medium">+15-25%</span>
              </div>
              <div className="flex justify-between">
                <span className="body text-sm">Timeline:</span>
                <span className="body text-sm font-medium">2-4 weeks</span>
              </div>
              <div className="flex justify-between">
                <span className="body text-sm">Confidence:</span>
                <span className="body text-sm font-medium">{Math.round(insight.confidenceScore * 100)}%</span>
              </div>
            </div>
          </div>
          
          <button className="w-full bg-accent text-black py-3 rounded-lg caption font-medium hover:bg-accent/90">
            Run Full Simulation
          </button>
        </div>
      )}

      {activeTab === 'playbook' && (
        <div className="space-y-md">
          <div className="p-md bg-green-50 rounded-lg border border-green-200">
            <h4 className="caption font-semibold mb-2">Auto-Generated Playbook</h4>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Identify target user segment</li>
              <li>Design A/B test parameters</li>
              <li>Set up tracking metrics</li>
              <li>Launch experiment</li>
              <li>Monitor and optimize</li>
            </ol>
          </div>
          
          <div className="space-y-2">
            <button className="w-full bg-primary text-white py-3 rounded-lg caption font-medium hover:bg-primary/90">
              Create Playbook
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-lg caption hover:bg-gray-50">
              Customize Steps
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ActionPanel