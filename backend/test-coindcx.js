const axios = require('axios');

// Test CoinDCX API
async function testCoinDCXAPI() {
  try {
    console.log('Testing CoinDCX API for INR prices...\n');
    
    const response = await axios.get('https://api.coindcx.com/exchange/ticker');
    
    // Filter for INR pairs we support
    const supportedPairs = ['BTCINR', 'ETHINR', 'ADAINR', 'DOTINR', 'LINKINR'];
    
    console.log('✅ Successfully fetched prices from CoinDCX:');
    
    supportedPairs.forEach(pair => {
      const coinData = response.data.find(coin => coin.market === pair);
      if (coinData) {
        console.log(`${pair}: ₹${parseFloat(coinData.last_price).toLocaleString('en-IN')}`);
        console.log(`  24h Change: ${coinData.change_24_hour || 'N/A'}%`);
        console.log(`  Volume: ₹${parseFloat(coinData.volume || 0).toLocaleString('en-IN')}`);
        console.log('');
      }
    });
    
  } catch (error) {
    console.error('❌ Error fetching CoinDCX prices:', error.message);
  }
}

testCoinDCXAPI();