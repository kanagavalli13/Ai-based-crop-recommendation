export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🌾</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:block">AgriAnalytics</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-white hover:text-green-300 transition-colors duration-200">
              Home
            </a>
            <a href="#reports" className="text-white hover:text-green-300 transition-colors duration-200">
              Reports
            </a>
            <a href="#analytics" className="text-white hover:text-green-300 transition-colors duration-200">
              Analytics
            </a>
            <a href="#about" className="text-white hover:text-green-300 transition-colors duration-200">
              About Us
            </a>
          </div>

          {/* Sign In Button */}
          <button className="btn-secondary hidden sm:block text-sm">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}
