import Navbar from './Navbar';
import SearchBox from './SearchBox';

export default function HeroSection({ onResults, onLoading, onError }) {
  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(135deg, rgba(45, 80, 22, 0.8) 0%, rgba(26, 58, 26, 0.8) 100%), url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M10 50 Q 30 10 50 50 T 90 50" stroke="rgba(255,255,255,0.05)" fill="none" stroke-width="2"/%3E%3C/svg%3E")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Navbar />

      {/* Hero Content */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-screen">
        <div className="max-w-4xl w-full text-center animate-fadeInUp">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
            Welcome to
            <br />
            <span className="bg-gradient-to-r from-green-300 via-green-400 to-emerald-400 bg-clip-text text-transparent">
              Agri Analytics Dashboard
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-8 sm:mb-12 drop-shadow-md leading-relaxed">
            Gain Insights to Optimize Your Farming Operations
          </p>

          {/* Search Box */}
          <SearchBox onResults={onResults} onLoading={onLoading} onError={onError} />

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 sm:mt-16">
            <div className="glass rounded-lg p-4 sm:p-6">
              <p className="text-2xl sm:text-3xl font-bold text-green-300">8</p>
              <p className="text-gray-200 text-sm">Districts</p>
            </div>
            <div className="glass rounded-lg p-4 sm:p-6">
              <p className="text-2xl sm:text-3xl font-bold text-green-300">50+</p>
              <p className="text-gray-200 text-sm">Crop Types</p>
            </div>
            <div className="glass rounded-lg p-4 sm:p-6">
              <p className="text-2xl sm:text-3xl font-bold text-green-300">99%</p>
              <p className="text-gray-200 text-sm">Accuracy</p>
            </div>
            <div className="glass rounded-lg p-4 sm:p-6">
              <p className="text-2xl sm:text-3xl font-bold text-green-300">24/7</p>
              <p className="text-gray-200 text-sm">Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
}
