import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CoinSelector from './CoinSelector';
import PredictionChart from './PredictionChart';
import LoadingSpinner from './LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const [selectedCoin, setSelectedCoin] = useState('');
  const [predictionDays, setPredictionDays] = useState(1);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    fetchCoins();
  }, []);

  useEffect(() => {
    if (selectedCoin) {
      fetchCurrentPrice();
    }
  }, [selectedCoin]);

  const fetchCoins = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/coins');
      setCoins(response.data);
      if (response.data.length > 0 && !selectedCoin) {
        setSelectedCoin(response.data[0].symbol);
      }
    } catch (error) {
      console.error('Error fetching coins:', error);
    }
  };

  const fetchCurrentPrice = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/crypto/prices');
      const coinData = response.data.find(coin => coin.symbol === selectedCoin);
      if (coinData) {
        setCurrentPrice(coinData.price || 0);
      }
    } catch (error) {
      console.error('Error fetching current price:', error);
      setCurrentPrice(0);
    }
  };

  const generatePrediction = async () => {
    if (!selectedCoin) {
      alert('Please select a cryptocurrency first!');
      return;
    }
    
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:8000/api/crypto/predict', {
        symbol: selectedCoin,
        days: predictionDays
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setPrediction(response.data);
    } catch (error) {
      console.error('Error generating prediction:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
      } else {
        alert('Error generating prediction. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Crypto Price Prediction Dashboard</h1>
        <div className="controls">
          <CoinSelector 
            coins={coins}
            selectedCoin={selectedCoin}
            onCoinChange={setSelectedCoin}
          />
          <div className="days-selector">
            <label>Prediction Period:</label>
            <select 
              value={predictionDays} 
              onChange={(e) => setPredictionDays(parseInt(e.target.value))}
            >
              <option value={1}>1 Day</option>
              <option value={3}>3 Days</option>
              <option value={7}>7 Days</option>
              <option value={15}>15 Days</option>
              <option value={30}>30 Days</option>
            </select>
          </div>
          <button 
            onClick={generatePrediction}
            disabled={loading || !selectedCoin}
            className="predict-btn"
          >
            {loading ? 'Predicting...' : 'Generate Prediction'}
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="current-price-card">
          <h3>{selectedCoin} Current Price</h3>
          <div className="price">₹{currentPrice > 0 ? currentPrice.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'Loading...'}</div>
        </div>

        {prediction && (
          <div className="prediction-results">
            <div className="prediction-summary">
              <h3>Prediction Results for {selectedCoin}</h3>
              <div className="prediction-stats">
                <div className="stat">
                  <span className="label">Confidence:</span>
                  <span className="value">{prediction.confidence.toFixed(1)}%</span>
                </div>
                <div className="stat">
                  <span className="label">Model:</span>
                  <span className="value">{prediction.model_type}</span>
                </div>
                <div className="stat">
                  <span className="label">Prediction Period:</span>
                  <span className="value">{predictionDays} day{predictionDays > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>

            <div className="predictions-table">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Predicted Price (₹)</th>
                    {/* <th>Trend</th> */}
                    <th>Change from Current</th>
                    <th>Daily Change</th>
                    <th>Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {prediction.predicted_prices.map((pred, index) => {
                    const changePercent = currentPrice > 0 ? ((pred.price - currentPrice) / currentPrice * 100) : 0;
                    const prevPrice = index > 0 ? prediction.predicted_prices[index - 1].price : currentPrice;
                    const dailyChange = prevPrice > 0 ? ((pred.price - prevPrice) / prevPrice * 100) : 0;
                    const futureDate = new Date();
                    futureDate.setDate(futureDate.getDate() + pred.day);
                    
                    const accuracy = Math.max(60, prediction.confidence - (pred.day * 2));
                    
                    return (
                      <tr key={index}>
                        <td>{futureDate.toLocaleDateString('en-IN')}</td>
                        <td>Day {pred.day}</td>
                        <td>{pred.price ? pred.price.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : 'N/A'}</td>
                        {/* <td className={pred.trend}>
                          {pred.trend === 'increase' ? '📈' : '📉'} {pred.trend}
                        </td> */}
                        <td className={changePercent >= 0 ? 'positive' : 'negative'}>
                          {changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%
                        </td>
                        <td className={dailyChange >= 0 ? 'positive' : 'negative'}>
                          {dailyChange >= 0 ? '+' : ''}{dailyChange.toFixed(2)}%
                        </td>
                        <td className={`accuracy ${accuracy >= 80 ? 'high' : accuracy >= 70 ? 'medium' : 'low'}`}>
                          {accuracy.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <PredictionChart 
              currentPrice={currentPrice}
              predictions={prediction.predicted_prices}
              symbol={selectedCoin}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;