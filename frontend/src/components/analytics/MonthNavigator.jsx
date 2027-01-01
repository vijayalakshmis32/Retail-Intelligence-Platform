import React from 'react';

export default function MonthNavigator({ currentMonth, onMonthChange }) {
  // currentMonth expected in 'YYYY-MM' format
  const handlePrevMonth = () => {
    const [year, month] = currentMonth.split('-').map(Number);
    const date = new Date(year, month - 2, 1);
    const newMonthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    onMonthChange(newMonthStr);
  };

  const handleNextMonth = () => {
    const [year, month] = currentMonth.split('-').map(Number);
    const date = new Date(year, month, 1);
    const newMonthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    onMonthChange(newMonthStr);
  };

  return (
    <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
      <button
        onClick={handlePrevMonth}
        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700 font-bold transition"
      >
        ← Prev Month
      </button>

      <input
        type="month"
        value={currentMonth}
        onChange={(e) => onMonthChange(e.target.value)}
        className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm text-gray-800"
      />

      <button
        onClick={handleNextMonth}
        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700 font-bold transition"
      >
        Next Month →
      </button>
    </div>
  );
}