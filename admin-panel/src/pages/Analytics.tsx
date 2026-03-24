import React from 'react';

export default function Analytics() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Analytics Dashboard</h1>
      
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Daily Active Users</p>
          <p className="text-2xl font-bold text-indigo-600">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Monthly Active Users</p>
          <p className="text-2xl font-bold text-green-600">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Total Sessions</p>
          <p className="text-2xl font-bold text-blue-600">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Avg Session Duration</p>
          <p className="text-2xl font-bold text-purple-600">0m</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-medium mb-4">Reading Activity</h3>
          <div className="h-48 flex items-center justify-center text-gray-400">
            Chart will appear here
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-medium mb-4">Popular Surahs</h3>
          <div className="h-48 flex items-center justify-center text-gray-400">
            Data will appear here
          </div>
        </div>
      </div>
    </div>
  );
}
