const axios = require('axios');

// Test server endpoints
async function testServerEndpoints() {
  try {
    console.log('Testing server endpoints...\n');
    
    // Test coins endpoint
    console.log('Testing /api/coins endpoint...');
    const coinsResponse = await axios.get('http://localhost:5001/api/coins');
    console.log('✅ Coins endpoint working:', coinsResponse.data.length, 'coins available');
    
    // Test prices endpoint
    console.log('\nTesting /api/crypto/prices endpoint...');
    const pricesResponse = await axios.get('http://localhost:5001/api/crypto/prices');
    console.log('✅ Prices endpoint working:', pricesResponse.data.length, 'price records');
    
    // Show sample prices
    if (pricesResponse.data.length > 0) {
      console.log('\nSample prices:');
      pricesResponse.data.slice(0, 3).forEach(coin => {
        console.log(`${coin.symbol}: ₹${coin.price.toLocaleString('en-IN')}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error testing server:', error.message);
    console.log('Make sure the server is running on port 5001');
  }
}

testServerEndpoints();