import React, { useState } from 'react';

const CryptoCard = ({ crypto, onPredict, onViewChart, predictions }) => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const handlePredict = async () => {
    setLoading(true);
    const result = await onPredict(crypto.symbol);
    setPrediction(result);
    setLoading(false);
  };

  const latestPrediction = predictions[0];
  const priceChange = crypto.prediction ? 
    ((crypto.prediction - crypto.price) / crypto.price * 100).toFixed(2) : 0;

  return (
    <div className="crypto-card">
      <div className="crypto-header">
        <div className="crypto-symbol">{crypto.symbol}</div>
        <div className="crypto-price">${crypto.price?.toFixed(2)}</div>
      </div>
      
      <div style={{ marginBottom: '10px' }}>
        <small style={{ color: '#666' }}>
          Last updated: {new Date(crypto.timestamp).toLocaleTimeString()}
        </small>
      </div>

      {crypto.prediction && (
        <div style={{ 
          padding: '8px', 
          background: priceChange > 0 ? '#d4edda' : '#f8d7da',
          borderRadius: '5px',
          marginBottom: '10px'
        }}>
          <div>Predicted: ${crypto.prediction.toFixed(2)}</div>
          <div style={{ 
            color: priceChange > 0 ? '#155724' : '#721c24',
            fontSize: '0.9rem'
          }}>
            {priceChange > 0 ? '↗' : '↘'} {Math.abs(priceChange)}%
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <button 
          className="predict-btn" 
          onClick={handlePredict}
          disabled={loading}
          style={{ flex: 1 }}
        >
          {loading ? 'Predicting...' : 'Predict Price'}
        </button>
        
        <button 
          className="predict-btn" 
          onClick={() => onViewChart(crypto.symbol)}
          style={{ flex: 1 }}
        >
          View Chart
        </button>
      </div>

      {latestPrediction && (
        <div className="prediction-result">
          <div><strong>Latest AI Prediction:</strong></div>
          <div>Price: ${latestPrediction.predictedPrice.toFixed(2)}</div>
          <div>Confidence: {latestPrediction.confidence.toFixed(1)}%</div>
          <div style={{ fontSize: '0.8rem', color: '#666' }}>
            {new Date(latestPrediction.timestamp).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
};

export default CryptoCard;