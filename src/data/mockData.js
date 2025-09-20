export const mockData = {
  metrics: [
    {
      id: 1,
      type: 'revenue',
      label: 'Monthly Revenue',
      value: '$127,420',
      trend: 12.5,
      chartData: [
        { value: 95000 }, { value: 102000 }, { value: 108000 }, 
        { value: 115000 }, { value: 121000 }, { value: 127420 }
      ]
    },
    {
      id: 2,
      type: 'users',
      label: 'Active Users',
      value: '24,891',
      trend: 8.3,
      chartData: [
        { value: 21000 }, { value: 22500 }, { value: 23200 }, 
        { value: 23800 }, { value: 24200 }, { value: 24891 }
      ]
    },
    {
      id: 3,
      type: 'conversion',
      label: 'Conversion Rate',
      value: '3.42%',
      trend: -2.1,
      chartData: [
        { value: 3.8 }, { value: 3.6 }, { value: 3.5 }, 
        { value: 3.4 }, { value: 3.45 }, { value: 3.42 }
      ]
    },
    {
      id: 4,
      type: 'growth',
      label: 'Growth Score',
      value: '87/100',
      trend: 5.7,
      chartData: [
        { value: 82 }, { value: 83 }, { value: 84 }, 
        { value: 85 }, { value: 86 }, { value: 87 }
      ]
    }
  ],
  
  insights: [
    {
      id: 1,
      type: 'anomaly',
      title: 'Unusual Drop in Mobile Conversion',
      description: 'Mobile conversion rate has decreased by 15% over the past 3 days, particularly affecting iOS users in the checkout flow.',
      recommendation: 'Investigate mobile checkout UX issues and implement A/B test for simplified mobile payment flow.',
      confidenceScore: 0.92,
      priority: 'high',
      dataSources: ['Google Analytics', 'Stripe'],
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      type: 'recommendation',
      title: 'Optimize Email Campaign Timing',
      description: 'Analysis shows that emails sent on Tuesday at 2 PM have 23% higher open rates and 31% better click-through rates.',
      recommendation: 'Reschedule your weekly newsletter and promotional emails to Tuesday 2 PM for maximum engagement.',
      confidenceScore: 0.87,
      priority: 'medium',
      dataSources: ['Mailchimp', 'HubSpot'],
      createdAt: '2024-01-15T09:15:00Z'
    },
    {
      id: 3,
      type: 'simulation',
      title: 'New Feature Adoption Opportunity',
      description: 'Users who engage with the new dashboard feature show 40% higher retention and 2.3x more likely to upgrade to paid plans.',
      recommendation: 'Launch targeted onboarding campaign to increase feature adoption among free trial users.',
      confidenceScore: 0.84,
      priority: 'high',
      dataSources: ['Mixpanel', 'Stripe'],
      createdAt: '2024-01-15T08:45:00Z'
    },
    {
      id: 4,
      type: 'recommendation',
      title: 'Customer Support Efficiency',
      description: 'Support tickets are taking 23% longer to resolve, with 67% being repetitive questions about billing.',
      recommendation: 'Create self-service billing FAQ and implement chatbot for common billing queries.',
      confidenceScore: 0.79,
      priority: 'medium',
      dataSources: ['Zendesk', 'Intercom'],
      createdAt: '2024-01-15T07:30:00Z'
    }
  ]
}