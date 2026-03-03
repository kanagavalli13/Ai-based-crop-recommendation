export default function FeaturesSection() {
  const features = [
    {
      icon: '📊',
      title: 'Farm Overview',
      description: 'Get comprehensive insights into your farming operations with real-time analytics and historical data tracking.',
    },
    {
      icon: '🌾',
      title: 'Crop Analysis',
      description: 'Detailed analysis of crop performance, yield predictions, and optimization recommendations for maximum output.',
    },
    {
      icon: '📈',
      title: 'Market Trends',
      description: 'Stay updated with current market prices, demand forecasts, and profitable crop choices based on market analysis.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Key Features</h2>
          <p className="text-gray-200 text-lg">Comprehensive tools for modern farming</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-glass p-8 text-center hover:scale-110 transition-transform duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-200 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
