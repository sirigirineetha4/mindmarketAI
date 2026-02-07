import React from 'react';

const Analytics = () => {
  const stats = [
    {
      icon: '🎯',
      label: 'Campaigns Generated',
      value: '10,247',
      change: '+12%',
      changeType: 'positive',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '💼',
      label: 'Sales Pitches Created',
      value: '8,563',
      change: '+8%',
      changeType: 'positive',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📊',
      label: 'Market Reports',
      value: '5,421',
      change: '+15%',
      changeType: 'positive',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '⚡',
      label: 'Leads Scored',
      value: '15,892',
      change: '+23%',
      changeType: 'positive',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const recentActivity = [
    { type: 'campaign', text: 'New campaign generated for Tech Startup', time: '2 min ago', icon: '🎯' },
    { type: 'pitch', text: 'Sales pitch created for B2B SaaS', time: '5 min ago', icon: '💼' },
    { type: 'insight', text: 'Market insights for E-commerce industry', time: '12 min ago', icon: '📊' },
    { type: 'lead', text: 'High-value lead scored at 87%', time: '18 min ago', icon: '⚡' }
  ];

  return (
    <section className="mb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Analytics Dashboard</h2>
        <p className="text-gray-600">Real-time insights into your AI marketing activities</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
              <span className={`text-sm font-semibold px-2 py-1 rounded ${
                stat.changeType === 'positive' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Activity Feed and Chart */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">🔔</span>
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start pb-4 border-b border-gray-100 last:border-0">
                <span className="text-2xl mr-3">{activity.icon}</span>
                <div className="flex-1">
                  <p className="text-sm text-gray-700 font-medium">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">📈</span>
            Weekly Performance
          </h3>
          <div className="relative h-64">
            <div className="flex items-end justify-between h-full gap-2">
              {[65, 78, 82, 90, 88, 95, 92].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg transition-all hover:opacity-80 relative group"
                    style={{ height: `${value}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                      {value}% Active
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 mt-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">🚀 Quick Actions</h3>
        <div className="grid md:grid-cols-4 gap-4">
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition p-4 rounded-lg text-left">
            <div className="text-2xl mb-2">🎯</div>
            <div className="font-semibold">New Campaign</div>
            <div className="text-sm text-blue-100">Create marketing campaign</div>
          </button>
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition p-4 rounded-lg text-left">
            <div className="text-2xl mb-2">💼</div>
            <div className="font-semibold">Sales Pitch</div>
            <div className="text-sm text-blue-100">Generate persuasive pitch</div>
          </button>
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition p-4 rounded-lg text-left">
            <div className="text-2xl mb-2">📊</div>
            <div className="font-semibold">Market Insights</div>
            <div className="text-sm text-blue-100">Analyze market trends</div>
          </button>
          <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition p-4 rounded-lg text-left">
            <div className="text-2xl mb-2">⚡</div>
            <div className="font-semibold">Score Lead</div>
            <div className="text-sm text-blue-100">Predict conversion rate</div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Analytics;