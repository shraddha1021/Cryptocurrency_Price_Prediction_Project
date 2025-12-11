const mongoose = require('mongoose');

const cryptoSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  high_24h: {
    type: Number,
    required: true
  },
  low_24h: {
    type: Number,
    required: true
  },
  market_cap: {
    type: Number,
    required: true
  },
  volume_24h: {
    type: Number,
    required: true
  },
  price_change_24h: {
    type: Number,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const predictionSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true
  },
  current_price: {
    type: Number,
    required: true
  },
  predicted_prices: [{
    day: Number,
    price: Number,
    trend: String // 'increase' or 'decrease'
  }],
  confidence: {
    type: Number,
    required: true
  },
  model_type: {
    type: String,
    default: 'LSTM'
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = {
  Crypto: mongoose.model('Crypto', cryptoSchema),
  Prediction: mongoose.model('Prediction', predictionSchema)
};