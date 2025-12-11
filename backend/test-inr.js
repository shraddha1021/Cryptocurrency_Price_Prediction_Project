const axios = require('axios');

// Test INR price fetching
async function testINRPrices() {
  try {
    console.log('Testing CoinGecko API with INR currency...\n');
    
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=inr&include_24hr_change=true'
    );
    
    console.log('✅ Successfully fetched prices in INR:');
    for (const [coin, data] of Object.entries(response.data)) {
      console.log(`${coin.toUpperCase()}: ₹${data.inr.toLocaleString('en-IN')}`);
      if (data.inr_24h_change) {
        console.log(`  24h Change: ${data.inr_24h_change.toFixed(2)}%`);
      }
    }
    
  } catch (error) {
    console.error('❌ Error fetching INR prices:', error.message);
  }
}

testINRPrices();