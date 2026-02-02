import React, { useState, useEffect } from 'react';
import './RandomFactWidget.css';

const RandomFactWidget = () => {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFact = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random');
      if (!response.ok) {
        throw new Error('Failed to fetch fact');
      }
      const data = await response.json();
      setFact(data.text || 'No fact available');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="random-fact-widget">
      <div className="fact-content">
        {loading ? (
          <div className="fact-loading">Loading fact...</div>
        ) : error ? (
          <div className="fact-error">Error: {error}</div>
        ) : (
          <p className="fact-text">{fact}</p>
        )}
      </div>
      <button
        className="fact-refresh-button"
        onClick={fetchFact}
        disabled={loading}
      >
        {loading ? '⏳' : '🔄'} New Fact
      </button>
    </div>
  );
};

export default RandomFactWidget;
