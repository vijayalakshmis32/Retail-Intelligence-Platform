import React, { useState } from 'react';

export default function RevenueAnalytics() {
  const [viewMode, setViewMode] = useState('monthly'); // 'daily' or 'monthly'

  // Mock Sales Data
  const monthlySales = [
    { label: "Jan", revenue: 40000, cost: 25000 },
    { label: "Feb", revenue: 65000, cost: 40000 },
    { label: "Mar", revenue: 52000, cost: 31000 },
    { label: "Apr", revenue: 72000, cost: 42000 },
    { label: "May", revenue: 58000, cost: 35000 },
    { label: "Jun", revenue: 90000, cost: 50000 }
  ];

  const dailySales = [
    { label: "Mon", revenue: 12000, cost: 7000 },
    { label: "Tue", revenue: 18000, cost: 11000 },
    { label: "Wed", revenue: 15000, cost: 9000 },
    { label: "Thu", revenue: 22000, cost: 13000 },
    { label: "Fri", revenue: 28000, cost: 16000 },
    { label: "Sat", revenue: 35000, cost: 20000 },
    { label: "Sun", revenue: 25000, cost: 14000 }
  ];

  const activeData = viewMode === 'monthly' ? monthlySales : dailySales;

  // Max value for chart scaling
  const maxAmount = Math.max(...activeData.map((d) => d.revenue));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header & Toggle Controls */}
      <div className="flex flex-wrap justify-between items-center gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            {viewMode === 'monthly' ? 'Monthly Revenue Analytics' : 'Daily Revenue Analytics'}
          </h2>
          <p className="text-xs text-gray-400 mt-1">Track sales performance and growth</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md shadow-sm bg-gray-100 p-1">
            <button
              onClick={() => setViewMode('daily')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                viewMode === 'daily'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                viewMode === 'monthly'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
          </div>
          <span className="text-green-600 bg-green-50 px-2.5 py-1 rounded-full text-xs font-medium border border-green-200">
            +18% growth
          </span>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="mt-8 flex justify-between items-end h-64 px-4">
        {activeData.map((sale) => {
          const heightPercent = (sale.revenue / maxAmount) * 100;
          const profit = sale.revenue - sale.cost;

          return (
            <div key={sale.label} className="flex flex-col items-center group relative flex-1 mx-1">
              {/* Hover Tooltip displaying Rupee amounts */}
              <div className="absolute -top-12 hidden group-hover:flex flex-col items-center bg-gray-900 text-white text-xs rounded py-1 px-2 z-10 shadow-lg pointer-events-none">
                <span>Revenue: ₹{sale.revenue.toLocaleString('en-IN')}</span>
                <span className="text-green-400">Profit: ₹{profit.toLocaleString('en-IN')}</span>
              </div>

              {/* Bar */}
              <div
                className="w-full max-w-[36px] bg-blue-600 rounded-t-md hover:bg-blue-700 transition-all duration-300"
                style={{ height: `${heightPercent}%` }}
              ></div>

              {/* Label */}
              <p className="mt-3 text-xs font-medium text-gray-500">{sale.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}