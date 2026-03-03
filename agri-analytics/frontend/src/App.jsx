import { useState } from 'react';
import HeroSection from './components/HeroSection';
import ResultsSection from './components/ResultsSection';
import FeaturesSection from './components/FeaturesSection';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import './styles/index.css';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleResults = (data) => {
    setResults(data);
    // Scroll to results section
    setTimeout(() => {
      const resultsSection = document.getElementById('results');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleLoading = (isLoading) => {
    setLoading(isLoading);
  };

  const handleError = (errorMsg) => {
    setError(errorMsg);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-green-800">
      <HeroSection onResults={handleResults} onLoading={handleLoading} onError={handleError} />
      <div id="results">
        <ResultsSection results={results} loading={loading} error={error} />
      </div>
      <FeaturesSection />
      <StatsSection />
      <Footer />
    </div>
  );
}

export default App;
