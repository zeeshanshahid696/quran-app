import React from 'react'
import { 
  Users, 
  DollarSign, 
  CreditCard, 
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'

export default function Dashboard() {
  console.log('Dashboard rendered')

  const statCards = [
    { 
      title: 'Total Users', 
      value: '1,280', 
      change: '+12%', 
      icon: Users, 
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50 text-blue-600'
    },
    { 
      title: 'Active Subscriptions', 
      value: '420', 
      change: '+8%', 
      icon: CreditCard, 
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50 text-purple-600'
    },
    { 
      title: 'Total Revenue', 
      value: '12,450 AED', 
      change: '+18.5%', 
      icon: DollarSign, 
      color: 'bg-emerald-500',
      lightColor: 'bg-emerald-50 text-emerald-600'
    },
    { 
      title: 'Monthly Growth', 
      value: '18.5%', 
      change: '+3.2%', 
      icon: TrendingUp, 
      color: 'bg-amber-500',
      lightColor: 'bg-amber-50 text-amber-600'
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening.</p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.lightColor}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                {stat.change}
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <CreditCard className="w-8 h-8 text-emerald-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">85%</p>
          <p className="text-sm text-gray-500 mt-1">Subscription Renewal Rate</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">156</p>
          <p className="text-sm text-gray-500 mt-1">New Users This Week</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">89.50 AED</p>
          <p className="text-sm text-gray-500 mt-1">Avg. Revenue Per User</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="px-6 py-4 text-sm font-medium">TXN-001</td>
                <td className="px-6 py-4 text-sm">Ahmed Khan</td>
                <td className="px-6 py-4 text-sm font-medium">299.99 AED</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full">Lifetime</span></td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full">Completed</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm font-medium">TXN-002</td>
                <td className="px-6 py-4 text-sm">Fatima Ali</td>
                <td className="px-6 py-4 text-sm font-medium">99.99 AED</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">Yearly</span></td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full">Completed</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm font-medium">TXN-003</td>
                <td className="px-6 py-4 text-sm">Omar Hassan</td>
                <td className="px-6 py-4 text-sm font-medium">9.99 AED</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full">Monthly</span></td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-full">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
