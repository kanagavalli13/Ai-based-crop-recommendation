import { useState } from 'react';
import axios from 'axios';

export default function SearchBox({ onResults, onLoading, onError }) {
  const [district, setDistrict] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!district.trim()) {
      onError('Please enter a district name');
      return;
    }

    onLoading(true);
    onError(null);

    try {
      const response = await axios.post('http://localhost:8000/recommend', {
        district: district.trim(),
      });

      onResults(response.data);
      onLoading(false);
    } catch (error) {
      onLoading(false);
      if (error.response?.status === 404) {
        onError(error.response.data.detail || 'District not found');
      } else {
        onError('Failed to fetch recommendations. Please try again.');
      }
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto px-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="Search for district in Tamil Nadu..."
            className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-500 text-sm sm:text-base"
          />
        </div>
        <button
          type="submit"
          className="px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-200 shadow-lg whitespace-nowrap text-sm sm:text-base"
        >
          Search
        </button>
      </div>
      <p className="text-gray-200 text-xs sm:text-sm mt-2 text-center">
        Try: Coimbatore, Thanjavur, Madurai, Salem, Tirunelveli
      </p>
    </form>
  );
}
