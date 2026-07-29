import React from 'react';

export default function CategoryProfitTable({ categories = [] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">🏷️ Category Profitability</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">Category</th>
              <th className="p-3">Units Sold</th>
              <th className="p-3">Revenue (₹)</th>
              <th className="p-3">Cost (₹)</th>
              <th className="p-3">Net Profit (₹)</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.name} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 font-semibold text-gray-800">{cat.name}</td>
                <td className="p-3 text-gray-600">{cat.unitsSold} units</td>
                <td className="p-3 text-gray-800 font-medium">₹{cat.revenue.toLocaleString('en-IN')}</td>
                <td className="p-3 text-orange-600">₹{cat.cost.toLocaleString('en-IN')}</td>
                <td className="p-3 text-green-600 font-bold">₹{cat.profit.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}