import React from "react";
import Navbar from "../components/home/Navbar";
import DashboardCard from "../components/home/DashboardCard";
import RevenueAnalytics from "../components/home/RevenueAnalytics";

function Home() {
  return (
    <div className="ml-64 min-h-screen bg-gray-100">
      <Navbar />

      <main className="p-8">
        {/* Statistics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard
            title="Revenue"
            value="₹1,25,000"
            subtitle="This Month"
            color="text-green-600"
          />

          <DashboardCard
            title="Orders"
            value="324"
            subtitle="Completed Orders"
            color="text-blue-600"
          />

          <DashboardCard
            title="Customers"
            value="185"
            subtitle="Registered Users"
            color="text-purple-600"
          />

          <DashboardCard
            title="Products"
            value="87"
            subtitle="Available Products"
            color="text-orange-600"
          />
        </div>

        {/* Revenue Analytics Chart & Details */}
        <div className="mt-8">
          <RevenueAnalytics />
        </div>
      </main>
    </div>
  );
}

// Export Home page component
export default Home;