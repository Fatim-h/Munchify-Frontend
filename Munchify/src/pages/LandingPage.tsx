export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-8">

      {/* HEADER */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to Munchify AI
        </h1>
        <p className="text-gray-500">
          Smart insights, predictions, and analytics in one place
        </p>
      </div>

      {/* FEATURE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {Array(6).fill(0).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow p-5 border border-gray-100"
          >
            {/* Image placeholder */}
            <div className="h-28 bg-gray-200 rounded-xl mb-4" />

            {/* Text lines */}
            <div className="space-y-2">
              <div className="h-3 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>

            {/* Button dots */}
            <div className="flex gap-2 mt-4">
              <div className="w-2 h-2 bg-gray-300 rounded-full" />
              <div className="w-2 h-2 bg-gray-300 rounded-full" />
              <div className="w-2 h-2 bg-gray-300 rounded-full" />
            </div>
          </div>
        ))}

      </div>

      {/* BOTTOM HERO SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* LEFT DARK CARD */}
        <div className="bg-gray-900 text-white rounded-2xl p-8 space-y-4">

          <h2 className="text-2xl font-semibold">
            AI Powered Insights
          </h2>

          <p className="text-gray-300 text-sm">
            Get real-time predictions and model evaluations with high accuracy.
          </p>

          <button className="px-4 py-2 bg-blue-500 rounded-lg">
            Get Started
          </button>

        </div>

        {/* RIGHT LIGHT CARD */}
        <div className="bg-white rounded-2xl p-8 space-y-4 shadow">

          <h2 className="text-2xl font-semibold text-gray-800">
            Smart Analytics
          </h2>

          <p className="text-gray-500 text-sm">
            Visualize RMSE, Precision, Recall and system performance easily.
          </p>

          <button className="px-4 py-2 bg-gray-900 text-white rounded-lg">
            View Dashboard
          </button>

        </div>

      </div>

    </div>
  );
}