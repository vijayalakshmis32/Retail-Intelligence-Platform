import React from 'react';

export default function MonthlyAnalyticsTable({ selectedMonth, data = [] }) {
  const totalMonthlyRev = data.reduce((sum, item) => sum + item.totalRevenue, 0);
  const totalMonthlyProfit = data.reduce((sum, item) => sum + item.totalProfit, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Monthly Day-by-Day Summary</h3>
          <p className="text-xs text-gray-500">Aggregated performance for {selectedMonth}</p>
        </div>
        <div className="flex gap-4 text-sm font-semibold">
          <span className="text-gray-600">Month Revenue: <strong className="text-blue-600">₹{totalMonthlyRev.toLocaleString('en-IN')}</strong></span>
          <span className="text-gray-600">Month Profit: <strong className="text-green-600">₹{totalMonthlyProfit.toLocaleString('en-IN')}</strong></span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">Date</th>
              <th className="p-3">Orders Count</th>
              <th className="p-3">Total Items Sold</th>
              <th className="p-3">Revenue (₹)</th>
              <th className="p-3">Cost Price (₹)</th>
              <th className="p-3">Net Profit (₹)</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row) => (
                <tr key={row.date} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3 font-semibold text-gray-800">{row.date}</td>
                  <td className="p-3 text-gray-600">{row.ordersCount} orders</td>
                  <td className="p-3 text-gray-600">{row.itemsSold} units</td>
                  <td className="p-3 font-semibold text-blue-600">₹{row.totalRevenue.toLocaleString('en-IN')}</td>
                  <td className="p-3 text-orange-600">₹{row.totalCost.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-bold text-green-600">₹{row.totalProfit.toLocaleString('en-IN')}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-400">
                  No monthly aggregated data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}