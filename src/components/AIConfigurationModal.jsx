import React, { useState } from 'react'
import { X, Brain, Settings, Zap } from 'lucide-react'

const AIConfigurationModal = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('parameters')

  const tabs = [
    { id: 'parameters', label: 'Parameters', icon: Settings },
    { id: 'training', label: 'Training', icon: Brain },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-surface rounded-xl w-full max-w-2xl mx-lg max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-lg border-b border-gray-200">
          <h2 className="headline">AI Configuration</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-2 px-lg py-md border-b-2 transition-colors
                  ${activeTab === tab.id 
                    ? 'border-primary text-primary bg-blue-50' 
                    : 'border-transparent text-muted hover:text-text'
                  }
                `}
              >
                <Icon size={16} />
                <span className="caption font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="p-lg max-h-96 overflow-y-auto">
          {activeTab === 'parameters' && (
            <div className="space-y-lg">
              <div>
                <label className="block caption font-medium mb-2">Insight Sensitivity</label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  defaultValue="7"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>Conservative</span>
                  <span>Aggressive</span>
                </div>
              </div>

              <div>
                <label className="block caption font-medium mb-2">Confidence Threshold</label>
                <input 
                  type="range" 
                  min="50" 
                  max="95" 
                  defaultValue="75"
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>50%</span>
                  <span>95%</span>
                </div>
              </div>

              <div>
                <label className="block caption font-medium mb-2">Recommendation Frequency</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Real-time</option>
                  <option>Hourly</option>
                  <option>Daily</option>
                  <option>Weekly</option>
                </select>
              </div>

              <div>
                <label className="block caption font-medium mb-2">Focus Areas</label>
                <div className="space-y-2">
                  {['Revenue Growth', 'User Acquisition', 'Retention', 'Conversion Optimization'].map((area) => (
                    <label key={area} className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="body text-sm">{area}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'training' && (
            <div className="space-y-lg">
              <div className="p-md bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap size={16} className="text-blue-600" />
                  <h4 className="caption font-semibold">Model Status</h4>
                </div>
                <p className="body text-sm">Your AI model is currently training on your data. Training will complete in approximately 2 hours.</p>
              </div>

              <div>
                <label className="block caption font-medium mb-2">Training Data Sources</label>
                <div className="space-y-2">
                  {['Google Analytics', 'Stripe', 'HubSpot', 'Slack'].map((source) => (
                    <div key={source} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="body text-sm">{source}</span>
                      <span className="caption text-green-600">Connected</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block caption font-medium mb-2">Model Performance</label>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="body text-sm">Accuracy</span>
                    <span className="body text-sm font-medium">87%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="body text-sm">Precision</span>
                    <span className="body text-sm font-medium">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="body text-sm">Last Updated</span>
                    <span className="body text-sm font-medium">2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-md p-lg border-t border-gray-200">
          <button 
            onClick={onClose}
            className="px-lg py-md border border-gray-300 rounded-lg caption hover:bg-gray-50"
          >
            Cancel
          </button>
          <button className="px-lg py-md bg-primary text-white rounded-lg caption hover:bg-primary/90">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default AIConfigurationModal