import React from 'react';

export default function Quran() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Quran Content Management</h1>
      
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-2xl font-bold text-indigo-600">114</p>
          <p className="text-sm text-gray-500">Surahs</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-2xl font-bold text-green-600">6,236</p>
          <p className="text-sm text-gray-500">Ayahs</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">0</p>
          <p className="text-sm text-gray-500">Translations</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">0</p>
          <p className="text-sm text-gray-500">Reciters</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-medium">Surah List</h3>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700">
            Import Quran Data
          </button>
        </div>
        <div className="p-6 text-center text-gray-500">
          Click "Import Quran Data" to populate the database with complete Quran text
        </div>
      </div>
    </div>
  );
}
