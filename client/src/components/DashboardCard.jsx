import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import RevenueAnalytics from "../components/RevenueAnalytics";
function DashboardCard({ title, value, color }) {

    return (

        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">

            <p className="text-gray-500">

                {title}                                    

            </p>

            <h2 className={`text-4xl font-bold mt-3 ${color}`}>

                {value}

            </h2>

        </div>

    );

}
function Dashboard() {
  return (
    <div className="ml-64 min-h-screen bg-gray-100">
      <Navbar />

      <main className="p-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-4 gap-6">
          <StatCard
            title="Revenue"
            value="₹1,25,000"
            subtitle="This Month"
            color="text-green-600"
          />

          <StatCard
            title="Orders"
            value="324"
            subtitle="Completed Orders"
            color="text-blue-600"
          />

          <StatCard
            title="Customers"
            value="185"
            subtitle="Registered Users"
            color="text-purple-600"
          />

          <StatCard
            title="Products"
            value="87"
            subtitle="Available Products"
            color="text-orange-600"
          />
        </div>

        {/* Revenue Analytics */}
        <div className="mt-8">
          <RevenueAnalytics />
        </div>
      </main>
    </div>
  );
}


export default DashboardCard;