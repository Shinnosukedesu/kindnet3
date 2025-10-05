// frontend/src/components/LiveDemoFeed.jsx
import React from 'react';
import ResultCard from './ResultCard';

const LiveDemoFeed = ({ result }) => {
  return (
    <div className="live-demo-feed">
      <h2>Live Demo Feed</h2>
      
      {/* State: Loading */}
      {result === 'loading' && (
        <div className="no-analysis" style={{ backgroundColor: '#ccf' }}>
          ⏳ Analyzing content... Please wait.
        </div>
      )}
      
      {/* State: Initial/No Data */}
      {!result && result !== 'loading' && (
        <div className="no-analysis">
          No analysis yet -- upload an image or paste text and press Analyze Content.
        </div>
      )}
      
      {/* State: Error */}
      {result && result.error && (
        <div className="error-message">
          ⚠ *API CONNECTION ERROR:* {result.message}
        </div>
      )}

      {/* State: Success */}
      {result && !result.error && result !== 'loading' && (
        <ResultCard prediction={result} />
      )}
    </div>
  );
};

export default LiveDemoFeed;