export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-6">

      {/* TOP STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <StatCard label="RMSE" value="0.042" color="text-red-500" />
        <StatCard label="Precision" value="92.4%" color="text-green-500" />
        <StatCard label="Recall" value="89.1%" color="text-blue-500" />

      </div>

      {/* MIDDLE SECTION */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">

  {/* PIE CHART - BIGGER SPACE */}
  <div className="md:col-span-3 bg-white rounded-2xl shadow p-5 space-y-3">
    <h3 className="font-semibold">Model Summary</h3>

    <div className="h-64 flex items-center justify-center text-gray-400">
      Pie Chart goes here
    </div>
  </div>

  {/* TOP CHOICE - SMALLER SPACE */}
  <div className="md:col-span-1 bg-white rounded-2xl shadow p-5 flex flex-col items-center text-center">

    <img
      src="https://via.placeholder.com/120"
      className="w-24 h-24 rounded-xl object-cover"
    />

    <h2 className="text-lg font-semibold mt-3">Top Choice</h2>

    <p className="text-gray-500 text-sm mt-1">
      Best performing model
    </p>

    <button className="mt-4 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm w-full">
      View Details
    </button>

  </div>

</div>
      {/* BOTTOM - CHART PLACEHOLDER */}
      <div className="bg-white rounded-2xl shadow p-6">

        <h3 className="font-semibold mb-4">Users Trend</h3>

        <div className="h-64 flex items-center justify-center text-gray-400">
          {/* Replace with chart library later */}
          Line Chart Goes Here
        </div>

      </div>

    </div>
  );
}

/* Small reusable stat card */
function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className={`text-2xl font-bold mt-2 ${color}`}>{value}</p>
    </div>
  );
}