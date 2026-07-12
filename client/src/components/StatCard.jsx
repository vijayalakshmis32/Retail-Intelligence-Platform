function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition duration-300">
      <h3 className="text-gray-500 text-sm font-medium">
        {title}
      </h3>

      <h2 className={`text-3xl font-bold mt-3 ${color}`}>
        {value}
      </h2>

      <p className="text-sm text-gray-400 mt-2">
        {subtitle}
      </p>
    </div>
  );
}

export default StatCard;