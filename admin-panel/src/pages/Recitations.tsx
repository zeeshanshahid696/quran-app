import React from 'react';

export default function Recitations() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Audio Recitations</h1>
      
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-medium">Reciters</h3>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700">
            Add Reciter
          </button>
        </div>
        <div className="p-6 text-center text-gray-500">
          No reciters added yet. Add reciters to enable audio playback.
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h3 className="font-medium">Audio Files</h3>
        </div>
        <div className="p-6 text-center text-gray-500">
          No audio files uploaded
        </div>
      </div>
    </div>
  );
}
