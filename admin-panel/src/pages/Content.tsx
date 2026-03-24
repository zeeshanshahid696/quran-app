import React from 'react'

export default function Content() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Content Management</h1>
      
      <div className="grid grid-cols-4 gap-5 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Surahs</p>
          <p className="text-2xl font-bold">114</p>
          <p className="text-xs text-gray-400">Complete</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Ayahs</p>
          <p className="text-2xl font-bold">6,236</p>
          <p className="text-xs text-gray-400">Total verses</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Translations</p>
          <p className="text-2xl font-bold">11</p>
          <p className="text-xs text-gray-400">Available</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Reciters</p>
          <p className="text-2xl font-bold">11</p>
          <p className="text-xs text-gray-400">Audio available</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Translations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Lang</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Type</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                <tr>
                  <td className="px-4 py-2">Sahih International</td>
                  <td className="px-4 py-2">English</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Free</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Yusuf Ali</td>
                  <td className="px-4 py-2">English</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Free</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Pickthall</td>
                  <td className="px-4 py-2">English</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Free</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Clear Quran</td>
                  <td className="px-4 py-2">English</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-800 rounded">Premium</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Mufti Taqi Usmani</td>
                  <td className="px-4 py-2">English</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-800 rounded">Premium</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4">
            <button className="text-sm text-blue-600 hover:underline">Manage Translations →</button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Reciters</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Style</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Type</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                <tr>
                  <td className="px-4 py-2">Abdul Basit</td>
                  <td className="px-4 py-2">Murattal</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Free</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Mishary Alafasy</td>
                  <td className="px-4 py-2">Murattal</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Free</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Maher Al-Muaiqly</td>
                  <td className="px-4 py-2">Murattal</td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-800 rounded">Premium</span></td>
                  <td className="px-4 py-2"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4">
            <button className="text-sm text-blue-600 hover:underline">Manage Reciters →</button>
          </div>
        </div>
      </div>
    </div>
  )
}
