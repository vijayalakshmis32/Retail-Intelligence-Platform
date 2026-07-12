import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Home() {
  return (
    <div className="ml-64 min-h-screen bg-gray-100">
      <Navbar />

      <main className="p-8">
        <div className="grid grid-cols-4 gap-6">

          <DashboardCard
            title="Products"
            value="254"
            color="text-blue-600"
          />

          <DashboardCard
            title="Orders"
            value="173"
            color="text-green-600"
          />

          <DashboardCard
            title="Customers"
            value="120"
            color="text-purple-600"
          />

          <DashboardCard
            title="Revenue"
            value="$12.4K"
            color="text-orange-600"
          />

        </div>
      </main>
    </div>
  );
}

export default Home;