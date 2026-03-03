export default function Footer() {
  return (
    <footer className="glass-dark border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">About Us</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              AgriAnalytics is dedicated to empowering farmers with AI-powered insights for sustainable and profitable agriculture.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Home</a></li>
              <li><a href="#reports" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Reports</a></li>
              <li><a href="#analytics" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Analytics</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-green-300 transition-colors text-sm">About</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Documentation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Support</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-300 transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Stay Updated</h4>
            <p className="text-gray-300 text-sm mb-4">Subscribe to our newsletter for latest insights and updates.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-l-lg bg-white/20 text-white placeholder-gray-400 focus:outline-none text-sm"
              />
              <button className="px-3 py-2 bg-green-500 text-white rounded-r-lg hover:bg-green-600 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 AgriAnalytics. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
