const { PythonShell } = require('python-shell');
const path = require('path');

class MLService {
  static async predictPrice(historicalPrices, symbol) {
    try {
      if (historicalPrices.length < 5) {
        return {
          prediction: 0,
          confidence: 0,
          error: 'Insufficient historical data'
        };
      }

      const prices = historicalPrices.map(item => item.price);
      
      const options = {
        mode: 'text',
        pythonPath: 'python',
        pythonOptions: ['-u'],
        scriptPath: __dirname,
        args: [JSON.stringify(prices)]
      };

      return new Promise((resolve, reject) => {
        PythonShell.run('ml_predictor.py', options, (err, results) => {
          if (err) {
            console.error('Python script error:', err);
            // Fallback to simple prediction
            resolve(this.simplePrediction(prices));
          } else {
            try {
              const result = JSON.parse(results[0]);
              resolve({
                prediction: result.prediction,
                confidence: result.confidence,
                method: 'ML'
              });
            } catch (parseErr) {
              console.error('Parse error:', parseErr);
              resolve(this.simplePrediction(prices));
            }
          }
        });
      });
    } catch (error) {
      console.error('ML Service error:', error);
      return this.simplePrediction(historicalPrices.map(item => item.price));
    }
  }

  static simplePrediction(prices) {
    if (prices.length < 2) {
      return { prediction: 0, confidence: 0, method: 'fallback' };
    }

    // Simple moving average with trend
    const recentPrices = prices.slice(-5);
    const avg = recentPrices.reduce((a, b) => a + b) / recentPrices.length;
    
    // Calculate trend
    const trend = (prices[prices.length - 1] - prices[prices.length - 2]) / prices[prices.length - 2];
    
    // Apply trend to average
    const prediction = avg * (1 + (trend * 0.5));
    
    // Calculate confidence based on price stability
    const volatility = this.calculateVolatility(recentPrices);
    const confidence = Math.max(60, Math.min(90, 85 - (volatility * 100)));

    return {
      prediction,
      confidence,
      method: 'simple'
    };
  }

  static calculateVolatility(prices) {
    if (prices.length < 2) return 0;
    
    const returns = [];
    for (let i = 1; i < prices.length; i++) {
      returns.push((prices[i] - prices[i-1]) / prices[i-1]);
    }
    
    const avgReturn = returns.reduce((a, b) => a + b) / returns.length;
    const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length;
    
    return Math.sqrt(variance);
  }

  static async batchPredict(cryptoData) {
    const predictions = {};
    
    for (const [symbol, data] of Object.entries(cryptoData)) {
      try {
        const result = await this.predictPrice(data, symbol);
        predictions[symbol] = result;
      } catch (error) {
        console.error(`Error predicting ${symbol}:`, error);
        predictions[symbol] = { prediction: 0, confidence: 0, error: error.message };
      }
    }
    
    return predictions;
  }
}

module.exports = MLService;