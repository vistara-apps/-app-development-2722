import React, { useState } from 'react'
import InsightCard from './InsightCard'
import ActionPanel from './ActionPanel'

const InsightsPanel = ({ insights }) => {
  const [selectedInsight, setSelectedInsight] = useState(null)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
      <div className="lg:col-span-2 space-y-lg">
        <div className="flex items-center justify-between">
          <h2 className="headline">AI-Generated Insights</h2>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-surface border border-gray-200 rounded-lg caption hover:bg-gray-50">
              Filter
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg caption hover:bg-primary/90">
              Refresh
            </button>
          </div>
        </div>
        
        <div className="space-y-md">
          {insights.map((insight) => (
            <InsightCard 
              key={insight.id}
              insight={insight}
              isSelected={selectedInsight?.id === insight.id}
              onClick={() => setSelectedInsight(insight)}
            />
          ))}
        </div>
      </div>
      
      <div className="lg:col-span-1">
        <ActionPanel insight={selectedInsight} />
      </div>
    </div>
  )
}

export default InsightsPanel