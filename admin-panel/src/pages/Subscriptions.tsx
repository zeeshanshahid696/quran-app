import React from 'react';

export default function Subscriptions() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Subscriptions</h1>
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Free Users</h3>
          <p className="text-3xl font-bold text-gray-600 mt-2">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Premium Users</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Monthly Revenue</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">$0</p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h3 className="font-medium">Recent Transactions</h3>
        </div>
        <div className="p-6 text-center text-gray-500">
          No transactions yet
        </div>
      </div>
    </div>
  );
}
