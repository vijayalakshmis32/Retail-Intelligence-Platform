import React from 'react';

export default function ProductPerformance({ bestSeller, leastSeller }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <span className="text-xs font-bold text-green-700 uppercase tracking-wider">
          🥇 Top Selling Product
        </span>
        {bestSeller ? (
          <>
            <h3 className="text-lg font-bold text-gray-800 mt-1">{bestSeller.name}</h3>
            <div className="text-sm text-gray-600 mt-2 space-y-1">
              <p>Category: <span className="font-semibold">{bestSeller.category}</span></p>
              <p>Units Sold: <span className="font-semibold text-gray-900">{bestSeller.unitsSold} units</span></p>
              <p>Total Revenue: <span className="font-semibold text-green-700">₹{bestSeller.revenue.toLocaleString('en-IN')}</span></p>
            </div>
          </>
        ) : <p className="text-sm text-gray-400 mt-2">No top seller data.</p>}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
          ⚠️ Least Selling Product
        </span>
        {leastSeller ? (
          <>
            <h3 className="text-lg font-bold text-gray-800 mt-1">{leastSeller.name}</h3>
            <div className="text-sm text-gray-600 mt-2 space-y-1">
              <p>Category: <span className="font-semibold">{leastSeller.category}</span></p>
              <p>Units Sold: <span className="font-semibold text-gray-900">{leastSeller.unitsSold} units</span></p>
              <p>Total Revenue: <span className="font-semibold text-amber-700">₹{leastSeller.revenue.toLocaleString('en-IN')}</span></p>
            </div>
          </>
        ) : <p className="text-sm text-gray-400 mt-2">No least seller data.</p>}
      </div>
    </div>
  );
}