export default function StatsSection() {
  const stats = [
    {
      title: 'Real-Time Data',
      description: 'Live monitoring of weather, soil conditions, and crop health data from IoT sensors across your farms.',
      icon: '⚡',
      details: ['Temperature Tracking', 'Humidity Levels', 'Soil Moisture'],
    },
    {
      title: 'Custom Reports',
      description: 'Generate detailed reports tailored to your specific needs with data visualization and actionable insights.',
      icon: '📋',
      details: ['Yield Analysis', 'Resource Usage', 'Cost Breakdown'],
    },
    {
      title: 'Advanced Insights',
      description: 'Leverage machine learning to predict trends, optimize resource allocation, and maximize crop profitability.',
      icon: '🤖',
      details: ['Disease Prediction', 'Yield Forecast', 'Market Analysis'],
    },
  ];

  return (
    <section id="analytics" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-rgba(45, 80, 22, 0.3) to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Advanced Analytics</h2>
          <p className="text-gray-200 text-lg">Empower your decisions with intelligent data insights</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-8 hover:bg-rgba(255, 255, 255, 0.15) transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">{stat.title}</h3>
                <span className="text-4xl">{stat.icon}</span>
              </div>

              <p className="text-gray-200 mb-6 leading-relaxed">{stat.description}</p>

              <div className="space-y-3">
                {stat.details.map((detail, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    <span className="text-gray-300">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-200 shadow-lg">
            Explore Analytics Dashboard
          </button>
        </div>
      </div>
    </section>
  );
}
