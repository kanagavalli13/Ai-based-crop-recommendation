export default function ResultsSection({ results, loading, error }) {
  if (!results && !loading && !error) {
    return null;
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-rgba(26, 58, 26, 0.5)">
      <div className="max-w-6xl mx-auto">
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="spinner mb-4"></div>
            <p className="text-white text-lg">Analyzing district data...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-500/20 border-2 border-red-400 rounded-lg p-6 text-center animate-fadeInUp">
            <p className="text-red-200 text-lg font-semibold">⚠️ {error}</p>
          </div>
        )}

        {/* Results State */}
        {results && !loading && (
          <div className="animate-fadeInUp">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-2">
                Recommendations for{' '}
                <span className="text-green-300">{results.district}</span>
              </h2>
              <p className="text-gray-200">Optimized crop suggestions based on local conditions</p>
            </div>

            {/* District Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              <div className="card-glass p-6 text-center">
                <p className="text-gray-300 text-sm mb-2">Soil Type</p>
                <p className="text-white text-xl font-semibold">{results.soil_type}</p>
              </div>
              <div className="card-glass p-6 text-center">
                <p className="text-gray-300 text-sm mb-2">Average Rainfall</p>
                <p className="text-white text-xl font-semibold">{results.avg_rainfall}</p>
              </div>
              <div className="card-glass p-6 text-center">
                <p className="text-gray-300 text-sm mb-2">Temperature Range</p>
                <p className="text-white text-xl font-semibold">{results.avg_temperature}</p>
              </div>
            </div>

            {/* Crops Recommendation */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Recommended Crops</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.recommended_crops.map((crop, index) => (
                  <div
                    key={index}
                    className="card p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-2xl font-bold text-primary">{crop.crop}</h4>
                      <span className="text-3xl">🌱</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-600 text-sm mb-2">Expected Yield</p>
                      <p className="text-green-600 text-lg font-semibold">{crop.expected_yield}</p>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <button className="w-full py-2 mt-2 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-200">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download Report Button */}
            <div className="text-center mt-12">
              <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-200 shadow-lg">
                📥 Download Report
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
