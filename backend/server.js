const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const cron = require('node-cron');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const { spawn } = require('child_process');
const { Crypto, Prediction } = require('./models/Crypto');
const User = require('./models/User');
const auth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/crypto-prediction', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const SUPPORTED_COINS = {
  'BTCINR': 'BTC',
  'ETHINR': 'ETH',
  'ADAINR': 'ADA',
  'DOTINR': 'DOT',
  'LINKINR': 'LINK',
  'BNBINR': 'BNB',
  'SOLINR': 'SOL',
  'AVAXINR': 'AVAX',
  'DOGEINR': 'DOGE',
  'XRPINR': 'XRP',
  'TRXINR': 'TRX',
  'UNIINR': 'UNI',
  'ATOMINR': 'ATOM',
  'ALGOINR': 'ALGO',
  'SHIBINR': 'SHIB',
  'NEARINR': 'NEAR',
  'APEINR': 'APE'
};

// Fetch historical data from CoinDCX
const fetchHistoricalData = async (symbol, days = 365) => {
  try {
    // CoinDCX doesn't provide historical data API, so we'll use current prices
    const response = await axios.get('https://api.coindcx.com/exchange/ticker');
    const coinData = response.data.find(coin => coin.market === symbol);
    
    if (!coinData) return [];
    
    // Generate mock historical data based on current price for demo
    const currentPrice = parseFloat(coinData.last_price);
    const historicalData = [];
    
    for (let i = days; i >= 0; i--) {
      const variation = (Math.random() - 0.5) * 0.1; // ±5% variation
      const price = currentPrice * (1 + variation);
      historicalData.push({
        timestamp: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        price: price
      });
    }
    
    return historicalData;
  } catch (error) {
    console.error(`Error fetching historical data for ${symbol}:`, error);
    return [];
  }
};

// Fetch current crypto prices from CoinDCX
const fetchCryptoPrices = async () => {
  try {
    const response = await axios.get('https://api.coindcx.com/exchange/ticker');
    
    for (const [market, symbol] of Object.entries(SUPPORTED_COINS)) {
      const coinData = response.data.find(coin => coin.market === market);
      
      if (coinData) {
        const currentPrice = parseFloat(coinData.last_price);
        const high24h = parseFloat(coinData.high) || currentPrice * 1.05;
        const low24h = parseFloat(coinData.low) || currentPrice * 0.95;
        const volume24h = parseFloat(coinData.volume) || 0;
        const change24h = parseFloat(coinData.change_24_hour) || 0;
        
        const crypto = new Crypto({
          symbol: symbol,
          name: market.replace('INR', ''),
          price: currentPrice,
          high_24h: high24h,
          low_24h: low24h,
          market_cap: currentPrice * volume24h, // Approximate market cap
          volume_24h: volume24h,
          price_change_24h: change24h
        });
        await crypto.save();
      }
    }
  } catch (error) {
    console.error('Error fetching crypto prices from CoinDCX:', error);
  }
};

// ML Prediction using Python service
const generateMLPrediction = async (symbol, days = 1) => {
  return new Promise((resolve, reject) => {
    // Get historical prices for the symbol
    Crypto.find({ symbol }).sort({ timestamp: -1 }).limit(100)
      .then(historicalData => {
        if (historicalData.length < 5) {
          resolve({ predictions: Array(days).fill(0), confidence: 0, model_type: 'Insufficient Data' });
          return;
        }

        const prices = historicalData.reverse().map(d => d.price);
        const pythonProcess = spawn('python', ['ml_predictor.py', JSON.stringify(prices), days.toString()]);
        
        let result = '';
        pythonProcess.stdout.on('data', (data) => {
          result += data.toString();
        });
        
        pythonProcess.on('close', (code) => {
          try {
            const prediction = JSON.parse(result);
            resolve(prediction);
          } catch (error) {
            resolve({ predictions: Array(days).fill(0), confidence: 0, model_type: 'Error' });
          }
        });
      })
      .catch(reject);
  });
};

const JWT_SECRET = process.env.JWT_SECRET || 'crypto-prediction-secret-key';

// Email configuration (mock for development)
const transporter = {
  sendMail: async (mailOptions) => {
    console.log('📧 Mock Email:');
    console.log('To:', mailOptions.to);
    console.log('Subject:', mailOptions.subject);
    return { messageId: 'mock-id' };
  }
};

// Send admin approval email
const sendAdminApprovalEmail = async (user) => {
  const approvalLink = `http://localhost:8000/api/auth/approve/${user._id}`;
  const rejectLink = `http://localhost:8000/api/auth/reject/${user._id}`;
  
  const emailHTML = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
      <h2 style="color: #333; text-align: center;">🔐 New User Registration Request</h2>
      
      <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="color: #667eea; margin-top: 0;">User Details:</h3>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Registration Date:</strong> ${new Date().toLocaleString()}</p>
      </div>
      
      <div style="text-align: center; margin: 30px 0;">
        <p style="font-size: 16px; color: #555;">Please review and approve or deny this registration request:</p>
        
        <div style="margin: 20px 0;">
          <a href="${approvalLink}" 
             style="display: inline-block; padding: 12px 30px; margin: 0 10px; background: #4CAF50; color: white; text-decoration: none; border-radius: 25px; font-weight: bold;">
            ✅ ALLOW
          </a>
          
          <a href="${rejectLink}" 
             style="display: inline-block; padding: 12px 30px; margin: 0 10px; background: #f44336; color: white; text-decoration: none; border-radius: 25px; font-weight: bold;">
            ❌ DENY
          </a>
        </div>
      </div>
      
      <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin-top: 20px;">
        <p style="margin: 0; font-size: 14px; color: #1976d2;">
          <strong>Note:</strong> This is an automated email from the Cryptocurrency Price Prediction System. 
          Click the appropriate button to approve or deny the registration request.
        </p>
      </div>
    </div>
  `;
  
  const mailOptions = {
    from: 'cryptoprediction.system@gmail.com',
    to: 'arpitavpatil2003@gmail.com',
    subject: `🔐 New User Registration Request - ${user.username}`,
    html: emailHTML
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log('Admin approval email sent successfully');
  } catch (error) {
    console.error('Error sending admin email:', error.message);
    // Continue with registration even if email fails
  }
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const user = new User({ 
      username, 
      email, 
      password,
      isApproved: false,
      approvalStatus: 'pending'
    });
    await user.save();
    
    // Send admin notification email
    await sendAdminApprovalEmail(user);
    
    console.log(`\n📧 Admin approval email sent for user: ${username} (${email})\n`);
    
    res.status(202).json({
      message: 'Registration request submitted. Waiting for admin approval.',
      status: 'pending'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin approval endpoint
app.get('/api/auth/approve/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }

    user.isApproved = true;
    user.approvalStatus = 'approved';
    await user.save();

    // Send approval confirmation email to user
    await sendUserApprovalEmail(user, true);

    res.send(`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 40px; text-align: center; border: 2px solid #4CAF50; border-radius: 15px; background: #f8fff8;">
        <h1 style="color: #4CAF50; font-size: 2.5em; margin-bottom: 20px;">✅ User Approved Successfully!</h1>
        <div style="background: white; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <p style="font-size: 1.2em; margin: 10px 0;"><strong>Username:</strong> ${user.username}</p>
          <p style="font-size: 1.2em; margin: 10px 0;"><strong>Email:</strong> ${user.email}</p>
        </div>
        <p style="font-size: 1.1em; color: #333; margin: 20px 0;">The user has been notified and can now login to the Cryptocurrency Price Prediction System.</p>
        <p style="color: #666; font-size: 0.9em;">You can close this window.</p>
      </div>
    `);
  } catch (error) {
    res.status(500).send('<h1>Error approving user</h1>');
  }
});

// Admin rejection endpoint
app.get('/api/auth/reject/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('<h1>User not found</h1>');
    }

    user.approvalStatus = 'rejected';
    await user.save();

    // Send rejection notification email to user
    await sendUserApprovalEmail(user, false);

    res.send(`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 40px; text-align: center; border: 2px solid #f44336; border-radius: 15px; background: #fff8f8;">
        <h1 style="color: #f44336; font-size: 2.5em; margin-bottom: 20px;">❌ User Registration Rejected</h1>
        <div style="background: white; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <p style="font-size: 1.2em; margin: 10px 0;"><strong>Username:</strong> ${user.username}</p>
          <p style="font-size: 1.2em; margin: 10px 0;"><strong>Email:</strong> ${user.email}</p>
        </div>
        <p style="font-size: 1.1em; color: #333; margin: 20px 0;">The user has been notified about the rejection.</p>
        <p style="color: #666; font-size: 0.9em;">You can close this window.</p>
      </div>
    `);
  } catch (error) {
    res.status(500).send('<h1>Error rejecting user</h1>');
  }
});

// Send user approval/rejection email
const sendUserApprovalEmail = async (user, approved) => {
  const emailHTML = approved ? `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #4CAF50; border-radius: 10px; background: #f8fff8;">
      <h2 style="color: #4CAF50; text-align: center;">✅ Registration Approved!</h2>
      <p>Dear ${user.username},</p>
      <p>Great news! Your registration for the Cryptocurrency Price Prediction System has been <strong>approved</strong>.</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="http://localhost:3000" style="display: inline-block; padding: 15px 30px; background: #4CAF50; color: white; text-decoration: none; border-radius: 25px; font-weight: bold;">
          Login Now
        </a>
      </div>
      <p>You can now access all features including:</p>
      <ul>
        <li>Real-time cryptocurrency price predictions</li>
        <li>Advanced LSTM neural network analysis</li>
        <li>Interactive dashboard and charts</li>
        <li>Multi-coin analysis tools</li>
      </ul>
      <p>Welcome to the system!</p>
    </div>
  ` : `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f44336; border-radius: 10px; background: #fff8f8;">
      <h2 style="color: #f44336; text-align: center;">❌ Registration Not Approved</h2>
      <p>Dear ${user.username},</p>
      <p>We regret to inform you that your registration for the Cryptocurrency Price Prediction System has not been approved at this time.</p>
      <p>If you believe this is an error or would like to reapply, please contact the administrator.</p>
      <p>Thank you for your interest in our system.</p>
    </div>
  `;
  
  const mailOptions = {
    from: 'cryptoprediction.system@gmail.com',
    to: user.email,
    subject: approved ? '✅ Registration Approved - Crypto Prediction System' : '❌ Registration Status - Crypto Prediction System',
    html: emailHTML
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log(`${approved ? 'Approval' : 'Rejection'} email sent to user: ${user.email}`);
  } catch (error) {
    console.error('Error sending user notification email:', error.message);
  }
};

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check if user is approved
    if (!user.isApproved) {
      if (user.approvalStatus === 'pending') {
        return res.status(403).json({ 
          error: 'Your registration is pending admin approval. Please wait for approval.' 
        });
      } else if (user.approvalStatus === 'rejected') {
        return res.status(403).json({ 
          error: 'Your registration has been rejected by admin.' 
        });
      }
    }
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      token,
      user: { id: user._id, username: user.username, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Routes
app.get('/api/coins', async (req, res) => {
  try {
    const coins = Object.entries(SUPPORTED_COINS).map(([market, symbol]) => ({
      id: market,
      symbol,
      name: symbol + ' (' + market + ')'
    }));
    res.json(coins);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/crypto/prices', async (req, res) => {
  try {
    const latestPrices = await Crypto.aggregate([
      { $sort: { timestamp: -1 } },
      { $group: { _id: '$symbol', latestPrice: { $first: '$$ROOT' } } },
      { $replaceRoot: { newRoot: '$latestPrice' } }
    ]);
    res.json(latestPrices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/crypto/history/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const history = await Crypto.find({ symbol }).sort({ timestamp: -1 }).limit(100);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/crypto/predict', auth, async (req, res) => {
  try {
    const { symbol, days = 1 } = req.body;
    
    const currentPrice = await Crypto.findOne({ symbol }).sort({ timestamp: -1 });
    if (!currentPrice) {
      return res.status(404).json({ error: 'Cryptocurrency not found' });
    }

    const prediction = await generateMLPrediction(symbol, days);
    
    const predictionData = {
      symbol,
      current_price: currentPrice.price,
      predicted_prices: prediction.predictions.map((price, index) => ({
        day: index + 1,
        price: price,
        trend: price > currentPrice.price ? 'increase' : 'decrease'
      })),
      confidence: prediction.confidence,
      model_type: prediction.model_type
    };

    const predictionRecord = new Prediction(predictionData);
    await predictionRecord.save();
    
    res.json(predictionRecord);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/predictions/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const predictions = await Prediction.find({ symbol })
      .sort({ created_at: -1 })
      .limit(10);
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/predictions', async (req, res) => {
  try {
    const predictions = await Prediction.find()
      .sort({ created_at: -1 })
      .limit(20);
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fetch prices every 5 minutes from CoinDCX
cron.schedule('*/5 * * * *', fetchCryptoPrices);

// Initial data fetch
fetchCryptoPrices();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});