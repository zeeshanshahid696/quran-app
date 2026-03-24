import React from 'react'

export default function Payments() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Payment Management</h1>
      
      <div className="grid grid-cols-4 gap-5 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="text-2xl font-bold">12,450 AED</p>
          <p className="text-xs text-gray-400">All time</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">This Month</p>
          <p className="text-2xl font-bold">2,340 AED</p>
          <p className="text-xs text-green-500">+15% from last month</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Active Subscriptions</p>
          <p className="text-2xl font-bold">156</p>
          <p className="text-xs text-gray-400">Currently active</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Pending Payments</p>
          <p className="text-2xl font-bold text-yellow-500">3</p>
          <p className="text-xs text-gray-400">Requires attention</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="px-6 py-4 text-sm">TXN-001</td>
                <td className="px-6 py-4 text-sm">user@example.com</td>
                <td className="px-6 py-4 text-sm">99.99 AED</td>
                <td className="px-6 py-4 text-sm">Yearly</td>
                <td className="px-6 py-4 text-sm">2026-03-19</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Completed</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm">TXN-002</td>
                <td className="px-6 py-4 text-sm">test@test.com</td>
                <td className="px-6 py-4 text-sm">9.99 AED</td>
                <td className="px-6 py-4 text-sm">Monthly</td>
                <td className="px-6 py-4 text-sm">2026-03-18</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Completed</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm">TXN-003</td>
                <td className="px-6 py-4 text-sm">new@user.com</td>
                <td className="px-6 py-4 text-sm">299.99 AED</td>
                <td className="px-6 py-4 text-sm">Lifetime</td>
                <td className="px-6 py-4 text-sm">2026-03-17</td>
                <td className="px-6 py-4"><span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
