import React, { useState, useEffect } from 'react';
import DateNavigator from '../components/analytics/DateNavigator';
import MonthNavigator from '../components/analytics/MonthNavigator';
import DailyAnalyticsTable from '../components/analytics/DailyAnalyticsTable';
import MonthlyAnalyticsTable from '../components/analytics/MonthlyAnalyticsTable';
import CategoryProfitTable from '../components/analytics/CategoryProfitTable';
import ProductPerformance from '../components/analytics/ProductPerformance';

export default function AnalyticsPage() {
  const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'monthly'
  const [selectedDate, setSelectedDate] = useState('2026-03-01');
  const [selectedMonth, setSelectedMonth] = useState('2026-03');

  // States ready for backend API population
  const [dailyData, setDailyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [bestSeller, setBestSeller] = useState(null);
  const [leastSeller, setLeastSeller] = useState(null);

  // --- PLACEHOLDER FOR BACKEND FETCHING ---
  useEffect(() => {
    if (viewMode === 'daily') {
      // Example backend call:
      // axios.get(`/api/analytics/daily?date=${selectedDate}`).then(res => setDailyData(res.data));
      
      // Mock Daily Data
      setDailyData([
        { id: 1, saleId: 'SALE-101', time: '10:30 AM', productName: 'Pencil', category: 'Stationery', qty: 20, revenue: 100, cost: 40, profit: 60 },
        { id: 2, saleId: 'SALE-102', time: '02:15 PM', productName: 'Lux Soap', category: 'Body Care', qty: 10, revenue: 380, cost: 280, profit: 100 }
      ]);
    } else {
      // Example backend call:
      // axios.get(`/api/analytics/monthly?month=${selectedMonth}`).then(res => setMonthlyData(res.data));
      
      // Mock Monthly Data
      setMonthlyData([
        { date: '2026-03-01', ordersCount: 5, itemsSold: 45, totalRevenue: 1200, totalCost: 700, totalProfit: 500 },
        { date: '2026-03-02', ordersCount: 8, itemsSold: 60, totalRevenue: 1800, totalCost: 1100, totalProfit: 700 }
      ]);
    }

    // Mock Categories & Performers
    setCategoryData([
      { name: "Body Care", unitsSold: 180, revenue: 6840, cost: 5040, profit: 1800 },
      { name: "Stationery", unitsSold: 230, revenue: 2750, cost: 1380, profit: 1370 }
    ]);
    setBestSeller({ name: "Lux Soap", category: "Body Care", unitsSold: 140, revenue: 5320 });
    setLeastSeller({ name: "Tata Salt", category: "Grocery", unitsSold: 12, revenue: 216 });
  }, [viewMode, selectedDate, selectedMonth]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen space-y-6 text-gray-900">
      {/* Top Header Controls */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Analytics & Business Insights</h2>
          <p className="text-xs text-gray-500 mt-1">Navigate daily transactions or monthly aggregates</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Mode Selector */}
          <div className="inline-flex rounded-lg shadow-sm bg-gray-200 p-1">
            <button
              onClick={() => setViewMode('daily')}
              className={`px-4 py-1.5 text-xs font-bold rounded-md transition ${
                viewMode === 'daily' ? 'bg-white text-blue-600 shadow' : 'text-gray-600'
              }`}
            >
              Daily View
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={`px-4 py-1.5 text-xs font-bold rounded-md transition ${
                viewMode === 'monthly' ? 'bg-white text-blue-600 shadow' : 'text-gray-600'
              }`}
            >
              Monthly View
            </button>
          </div>

          {/* Dynamic Navigators */}
          {viewMode === 'daily' ? (
            <DateNavigator currentDate={selectedDate} onDateChange={setSelectedDate} />
          ) : (
            <MonthNavigator currentMonth={selectedMonth} onMonthChange={setSelectedMonth} />
          )}
        </div>
      </div>

      {/* Main Table Component Based on Active View Mode */}
      {viewMode === 'daily' ? (
        <DailyAnalyticsTable selectedDate={selectedDate} data={dailyData} />
      ) : (
        <MonthlyAnalyticsTable selectedMonth={selectedMonth} data={monthlyData} />
      )}

      {/* Product Performers */}
      <ProductPerformance bestSeller={bestSeller} leastSeller={leastSeller} />

      {/* Category Profits */}
      <CategoryProfitTable categories={categoryData} />
    </div>
  );
}