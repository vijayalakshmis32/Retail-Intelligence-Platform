import React from 'react';

export default function DateNavigator({ currentDate, onDateChange }) {
  const handlePrevDay = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() - 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  return (
    <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
      <button
        onClick={handlePrevDay}
        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700 font-bold transition"
      >
        ←
      </button>

      <input
        type="date"
        value={currentDate}
        onChange={(e) => onDateChange(e.target.value)}
        className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm text-gray-800"
      />

      <button
        onClick={handleNextDay}
        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700 font-bold transition"
      >
        →
      </button>
    </div>
  );
}