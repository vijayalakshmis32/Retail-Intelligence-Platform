// Best & Least Selling Products Card
export function ProductPerformanceWidget() {
  const bestSeller = { name: "Lux Soap", category: "Body Care", unitsSold: 140, revenue: 5320 };
  const leastSeller = { name: "Tata Salt", category: "Grocery", unitsSold: 12, revenue: 216 };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Best Seller */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <span className="text-xs font-bold text-green-700 uppercase tracking-wider">
          🏆 Top Selling Product
        </span>
        <h3 className="text-lg font-bold text-gray-800 mt-1">{bestSeller.name}</h3>
        <div className="text-sm text-gray-600 mt-2 space-y-1">
          <p>Category: <span className="font-semibold">{bestSeller.category}</span></p>
          <p>Units Sold: <span className="font-semibold text-gray-900">{bestSeller.unitsSold} units</span></p>
          <p>Total Revenue: <span className="font-semibold text-green-700">₹{bestSeller.revenue.toLocaleString('en-IN')}</span></p>
        </div>
      </div>

      {/* Least Seller */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
          ⚠️ Least Selling Product
        </span>
        <h3 className="text-lg font-bold text-gray-800 mt-1">{leastSeller.name}</h3>
        <div className="text-sm text-gray-600 mt-2 space-y-1">
          <p>Category: <span className="font-semibold">{leastSeller.category}</span></p>
          <p>Units Sold: <span className="font-semibold text-gray-900">{leastSeller.unitsSold} units</span></p>
          <p>Total Revenue: <span className="font-semibold text-amber-700">₹{leastSeller.revenue.toLocaleString('en-IN')}</span></p>
        </div>
      </div>
    </div>
  );
}

// Category-Wise Profit Breakdown Table
export function CategoryProfitTable() {
  const categories = [
    { name: "Body Care", unitsSold: 180, revenue: 6840, cost: 5040, profit: 1800 },
    { name: "Stationery", unitsSold: 230, revenue: 2750, cost: 1380, profit: 1370 },
    { name: "Hair Care", unitsSold: 90, revenue: 900, cost: 540, profit: 360 },
    { name: "Grocery", unitsSold: 45, revenue: 810, cost: 540, profit: 270 }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">🏷️ Profit Breakdown by Category</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <th className="p-3">Category</th>
              <th className="p-3">Units Sold</th>
              <th className="p-3">Revenue</th>
              <th className="p-3">Cost Price</th>
              <th className="p-3">Net Profit</th>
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