import React from 'react';

const CoinSelector = ({ coins, selectedCoin, onCoinChange }) => {
  return (
    <div className="coin-selector">
      <label>Select Cryptocurrency:</label>
      <select 
        value={selectedCoin} 
        onChange={(e) => onCoinChange(e.target.value)}
        className="coin-select"
      >
        <option value="">Choose a cryptocurrency...</option>
        {coins.map(coin => (
          <option key={coin.symbol} value={coin.symbol}>
            {coin.symbol} - {coin.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CoinSelector;