import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';
import './CoinAnalysis.css';

const CoinAnalysis = () => {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [coinData, setCoinData] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCoins();
    fetchAllPrices();
  }, []);

  const fetchCoins = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/coins');
      setCoins(response.data);
    } catch (error) {
      console.error('Error fetching coins:', error);
    }
  };

  const fetchAllPrices = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/crypto/prices');
      setCoins(prevCoins => 
        prevCoins.map(coin => {
          const priceData = response.data.find(p => p.symbol === coin.symbol);
          return { 
            ...coin, 
            ...priceData,
            price: priceData?.price || 0,
            price_change_24h: priceData?.price_change_24h || 0,
            market_cap: priceData?.market_cap || 0
          };
        })
      );
    } catch (error) {
      console.error('Error fetching prices:', error);
    }
  };

  const selectCoin = async (coin) => {
    setSelectedCoin(coin);
    setLoading(true);
    
    try {
      // Fetch detailed coin data
      const priceResponse = await axios.get('http://localhost:8000/api/crypto/prices');
      const coinPrice = priceResponse.data.find(p => p.symbol === coin.symbol);
      setCoinData(coinPrice);

      // Fetch predictions for 1 day and 15 days
      const predictions1Day = await axios.post('http://localhost:8000/api/crypto/predict', {
        symbol: coin.symbol,
        days: 1
      });
      
      const predictions15Days = await axios.post('http://localhost:8000/api/crypto/predict', {
        symbol: coin.symbol,
        days: 15
      });

      setPredictions([
        { timeframe: '1 Day', data: predictions1Day.data },
        { timeframe: '15 Days', data: predictions15Days.data }
      ]);
    } catch (error) {
      console.error('Error fetching coin analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="coin-analysis">
      <h1>Cryptocurrency Analysis</h1>
      
      <div className="coins-grid">
        {coins.map(coin => (
          <div 
            key={coin.symbol} 
            className={`coin-card ${selectedCoin?.symbol === coin.symbol ? 'selected' : ''}`}
            onClick={() => selectCoin(coin)}
          >
            <div className="coin-header">
              <h3>{coin.symbol}</h3>
              <span className="coin-name">{coin.name}</span>
            </div>
            {coin.price > 0 && (
              <div className="coin-price">
                <div className="current-price">₹{coin.price.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                <div className={`price-change ${coin.price_change_24h >= 0 ? 'positive' : 'negative'}`}>
                  {coin.price_change_24h >= 0 ? '+' : ''}{coin.price_change_24h?.toFixed(2) || '0.00'}%
                </div>
              </div>
            )}
            {coin.market_cap > 0 && (
              <div className="market-cap">
                Market Cap: ₹{(coin.market_cap / 1e9).toFixed(2)}B
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedCoin && (
        <div className="coin-details">
          <h2>{selectedCoin.symbol} Analysis</h2>
          
          {loading ? (
            <LoadingSpinner message="Loading CoinDCX Analysis..." />
          ) : (
            <>
              {coinData && (
                <div className="coin-stats">
                  <div className="stat-card">
                    <h4>Current Price</h4>
                    <div className="stat-value">₹{coinData.price ? coinData.price.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'N/A'}</div>
                  </div>
                  <div className="stat-card">
                    <h4>24h High</h4>
                    <div className="stat-value">₹{coinData.high_24h ? coinData.high_24h.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'N/A'}</div>
                  </div>
                  <div className="stat-card">
                    <h4>24h Low</h4>
                    <div className="stat-value">₹{coinData.low_24h ? coinData.low_24h.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'N/A'}</div>
                  </div>
                  <div className="stat-card">
                    <h4>Market Cap</h4>
                    <div className="stat-value">₹{coinData.market_cap ? (coinData.market_cap / 1e9).toFixed(2) + 'B' : 'N/A'}</div>
                  </div>
                </div>
              )}

              {predictions.length > 0 && (
                <div className="predictions-section">
                  <h3>Price Predictions</h3>
                  {predictions.map((pred, index) => (
                    <div key={index} className="prediction-timeframe">
                      <h4>{pred.timeframe} Prediction</h4>
                      <div className="prediction-summary">
                        <div className="confidence-score">
                          Confidence: {pred.data.confidence.toFixed(1)}%
                        </div>
                        <div className="model-info">
                          Model: {pred.data.model_type}
                        </div>
                      </div>
                      
                      <table className="predictions-table">
                        <thead>
                          <tr>
                            <th>Day</th>
                            <th>Predicted Price</th>
                            <th>Trend</th>
                            <th>Change</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pred.data.predicted_prices.slice(0, pred.timeframe === '1 Day' ? 1 : 5).map((p, i) => {
                            const change = coinData.price > 0 ? ((p.price - coinData.price) / coinData.price * 100) : 0;
                            return (
                              <tr key={i}>
                                <td>{p.day}</td>
                                <td>₹{p.price ? p.price.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'N/A'}</td>
                                <td className={p.trend}>
                                  {p.trend === 'increase' ? '📈' : '📉'} {p.trend}
                                </td>
                                <td className={change >= 0 ? 'positive' : 'negative'}>
                                  {change >= 0 ? '+' : ''}{change.toFixed(2)}%
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CoinAnalysis;