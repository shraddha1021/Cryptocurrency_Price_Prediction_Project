# Cryptocurrency Price Prediction App with LSTM

A comprehensive full-stack application that uses LSTM neural networks to predict cryptocurrency prices with an interactive React dashboard and Node.js backend connected to MongoDB.

## 🚀 Features

### Dashboard
- **Interactive Coin Selection**: Choose from 10+ popular cryptocurrencies
- **Flexible Prediction Periods**: 1, 7, 15, or 30-day predictions
- **Real-time Price Updates**: Live data from CoinDCX API in Indian Rupees (INR)
- **LSTM Neural Network**: Advanced deep learning predictions
- **Confidence Scoring**: AI-powered accuracy assessment
- **Interactive Charts**: Visual prediction trends with Chart.js

### Coin Analysis Page
- **Multi-coin Overview**: Grid view of all supported cryptocurrencies
- **Detailed Analytics**: Market cap, 24h high/low, price changes
- **Dual Timeframe Predictions**: 1-day and 15-day forecasts
- **Trend Analysis**: Increase/decrease predictions with percentages
- **Real-time Updates**: Automatic price refreshing

## 🛠 Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Python** with TensorFlow/Keras for LSTM
- **CoinDCX API** for real-time cryptocurrency data in INR
- **Node-cron** for automated data collection

### Frontend
- **React 18** with modern hooks
- **Chart.js** for interactive data visualization
- **Axios** for API communication
- **Responsive CSS** with modern design

### Machine Learning
- **LSTM Neural Networks** using TensorFlow/Keras
- **Sequential Model** with dropout layers
- **MinMaxScaler** for data normalization
- **Time Series Prediction** with 60-day sequences

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (running on localhost:27017)
- **Python 3.8+** with pip
- **Git** (optional)

### Quick Setup
1. **Clone or download** the project
2. **Run installation script**:
   ```bash
   install-dependencies.bat
   ```

### Manual Installation

#### Backend Setup
```bash
cd backend
npm install
pip install tensorflow keras numpy pandas scikit-learn
```

#### Frontend Setup
```bash
cd frontend
npm install
```

#### MongoDB Setup
- Ensure MongoDB is running on `localhost:27017`
- Database and collections will be created automatically

## 🚀 Running the Application

### Option 1: Using Batch Scripts
```bash
# Terminal 1: Start Backend
start-backend.bat

# Terminal 2: Start Frontend
start-frontend.bat
```

### Option 2: Manual Start
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start
```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001

## 📊 Supported Cryptocurrencies

- Bitcoin (BTC)
- Ethereum (ETH)
- Cardano (ADA)
- Polkadot (DOT)
- Chainlink (LINK)
- Binance Coin (BNB)
- Solana (SOL)
- Polygon (MATIC)
- Avalanche (AVAX)
- Dogecoin (DOGE)

## 🔗 API Endpoints

### Cryptocurrency Data
- `GET /api/coins` - Get supported cryptocurrencies
- `GET /api/crypto/prices` - Get latest prices for all coins
- `GET /api/crypto/history/:symbol` - Get historical data

### Predictions
- `POST /api/crypto/predict` - Generate LSTM predictions
- `GET /api/predictions/:symbol` - Get recent predictions for a coin
- `GET /api/predictions` - Get all recent predictions

## 🧠 LSTM Model Architecture

```python
Sequential([
    LSTM(50, return_sequences=True, input_shape=(60, 1)),
    Dropout(0.2),
    LSTM(50, return_sequences=True),
    Dropout(0.2),
    LSTM(50),
    Dropout(0.2),
    Dense(1)
])
```

### Model Features
- **60-day sequence length** for pattern recognition
- **3 LSTM layers** with 50 units each
- **Dropout layers** (0.2) to prevent overfitting
- **Adam optimizer** for efficient training
- **Mean Squared Error** loss function

## 📱 User Interface

### Dashboard Page
1. **Select Cryptocurrency** from dropdown
2. **Choose Prediction Period** (1-30 days)
3. **Click "Generate Prediction"** to run LSTM model
4. **View Results** in table and chart format
5. **Monitor Confidence Score** and model performance

### Coin Analysis Page
1. **Browse All Coins** in grid layout
2. **Click Any Coin** for detailed analysis
3. **View Market Data** (price, market cap, 24h change)
4. **See Dual Predictions** (1-day and 15-day)
5. **Track Trends** with increase/decrease indicators

## 🔧 Configuration

### Environment Variables (Optional)
Create `.env` files in backend directory:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/crypto-prediction
COINDCX_API_URL=https://api.coindcx.com/exchange
```

### Model Parameters
Adjust in `lstm_predictor.py`:
- `sequence_length`: Historical data points (default: 60)
- `epochs`: Training iterations (default: 20)
- `batch_size`: Training batch size (default: 32)

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running: `mongod`
   - Check port 27017 is available

2. **Python Dependencies Error**
   - Install Python 3.8+
   - Run: `pip install -r requirements.txt`

3. **TensorFlow Installation Issues**
   - For Windows: `pip install tensorflow-cpu`
   - For GPU support: `pip install tensorflow-gpu`

4. **Port Already in Use**
   - Backend: Change PORT in server.js
   - Frontend: Set REACT_APP_PORT environment variable

### Performance Tips
- **First prediction** may take 30-60 seconds (model training)
- **Subsequent predictions** are faster (cached patterns)
- **Reduce epochs** in LSTM model for faster training
- **Increase sequence_length** for better accuracy

## 📈 Model Performance

### Accuracy Metrics
- **Confidence Score**: 65-90% typical range
- **Fallback Model**: Linear regression for insufficient data
- **Real-time Updates**: Prices refresh every 10 minutes
- **Historical Data**: Uses up to 365 days for training

### Prediction Quality
- **Short-term** (1-7 days): Higher accuracy
- **Medium-term** (15 days): Moderate accuracy
- **Long-term** (30+ days): Lower accuracy (market volatility)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details

## ⚠️ Disclaimer

This application is for educational and research purposes only. Cryptocurrency predictions are inherently uncertain and should not be used as the sole basis for investment decisions. Always conduct your own research and consult with financial advisors before making investment choices.

## 🔮 Future Enhancements

- [ ] Multiple ML models (GRU, Transformer)
- [ ] Sentiment analysis integration
- [ ] Portfolio management features
- [ ] Mobile app development
- [ ] Real-time WebSocket updates
- [ ] Advanced technical indicators
- [ ] User authentication system
- [ ] Prediction accuracy tracking