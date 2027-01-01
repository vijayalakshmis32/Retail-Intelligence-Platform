import React from 'react';

export default function DailyAnalyticsTable({ selectedDate, data = [] }) {
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Daily Sales Breakdown</h3>
          <p className="text-xs text-gray-500">Showing transaction records for {selectedDate}</p>
        </div>
        <div className="flex gap-4 text-sm font-semibold">
          <span className="text-gray-600">Revenue: <strong className="text-blue-600">₹{totalRevenue.toLocaleString('en-IN')}</strong></span>
          <span className="text-gray-600">Profit: <strong className="text-green-600">₹{totalProfit.toLocaleString('en-IN')}</strong></span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">Sale ID</th>
              <th className="p-3">Time</th>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Revenue (₹)</th>
              <th className="p-3">Cost (₹)</th>
              <th className="p-3">Profit (₹)</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row) => (
                <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3 font-semibold text-gray-800">{row.saleId}</td>
                  <td className="p-3 text-gray-500">{row.time}</td>
                  <td className="p-3 font-medium text-gray-800">{row.productName}</td>
                  <td className="p-3 text-gray-600">{row.category}</td>
                  <td className="p-3">{row.qty}</td>
                  <td className="p-3 font-semibold text-blue-600">₹{row.revenue}</td>
                  <td className="p-3 text-orange-600">₹{row.cost}</td>
                  <td className="p-3 font-bold text-green-600">₹{row.profit}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="p-6 text-center text-gray-400">
                  No sales recorded for this date.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}