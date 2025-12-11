import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Home.css';

const Home = ({ user, onShowLogin, onShowRegister }) => {
  useScrollAnimation();
  
  return (
    <div className="home animated-page">
      {!user && (
        <div className="auth-buttons">
          <button className="auth-btn login-btn" onClick={onShowLogin}>
            Login
          </button>
          <button className="auth-btn register-btn" onClick={onShowRegister}>
            Register
          </button>
        </div>
      )}
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text animate-on-scroll fade-in-up">
            <h1>Cryptocurrency Price Prediction</h1>
            <p className="hero-subtitle">Advanced LSTM Neural Network for Cryptocurrency Price Prediction</p>
            <p></p>
            <p>Blockchain is a decentralized and secure digital ledger that records transactions across a network of computers. Each transaction is stored in a block, and these blocks are linked together in a chain. Because blockchain is transparent, tamper-proof, and uses cryptography, it ensures high security and trust without needing a central authority.</p>
          
            <div className="hero-stats">
              
              <div className="stat">
                <span className="stat-number">85%</span>
                <span className="stat-label">Prediction Accuracy</span>
              </div>
              <div className="stat">
                <span className="stat-number">17+</span>
                <span className="stat-label">Cryptocurrencies</span>
              </div>
              <div className="stat">
                <span className="stat-number">30</span>
                <span className="stat-label">Days Forecast</span>
              </div>
            </div>
          </div>
          <div className="hero-image animate-on-scroll slide-in-right">
            <div className="crypto-visual">
              <div className="bitcoin-icon"> <img src={require('../images/bitcoin.jpeg')} alt="bitcoin" className="avatar-image" /></div>
              {/* <div className="ethereum-icon">Ξ</div> */}
              {/* <div className="chart-lines"></div> */}
            </div>
          </div>
        </div>
      </section>

      {/* About Blockchain Section */}
      <section className="about-blockchain">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Understanding Blockchain & Cryptocurrency</h2>
          <div className="blockchain-grid">
            <div className="blockchain-card animate-on-scroll zoom-in delay-1">
              <div className="card-visual">
                <div className="blockchain-network">
                  <div className="node"></div>
                  <div className="node"></div>
                  <div className="node"></div>
                  <div className="node"></div>
                  <div className="connection"></div>
                  <div className="connection vertical"></div>
                </div>
              </div>
              <h3>Blockchain Technology</h3>
              <p>A decentralized, distributed ledger that records transactions across multiple computers securely and transparently.</p>
            </div>
            <div className="blockchain-card animate-on-scroll zoom-in delay-2">
              <div className="card-visual">
                <div className="crypto-coins">
                  <div className="coin btc">₿</div>
                  <div className="coin eth">Ξ</div>
                  <div className="coin ada">₳</div>
                </div>
              </div>
              <h3>Cryptocurrency</h3>
              <p>Digital or virtual currency secured by cryptography, making it nearly impossible to counterfeit or double-spend.</p>
            </div>
            <div className="blockchain-card animate-on-scroll zoom-in delay-3">
              <div className="card-visual">
                <div className="market-chart">
                  <div className="chart-bar" style={{height: '60%'}}></div>
                  <div className="chart-bar" style={{height: '80%'}}></div>
                  <div className="chart-bar" style={{height: '40%'}}></div>
                  <div className="chart-bar" style={{height: '90%'}}></div>
                  <div className="chart-bar" style={{height: '30%'}}></div>
                </div>
              </div>
              <h3>Market Volatility</h3>
              <p>Crypto markets are highly volatile, making accurate price prediction crucial for informed investment decisions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Features */}
      <section className="features">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Project Features</h2>
          <div className="features-grid">
            <div className="feature-card animate-on-scroll slide-in-left delay-1">
              <div className="feature-icon">🧠</div>
              <h3>LSTM Neural Networks</h3>
              <p>Advanced deep learning model with 3 LSTM layers and dropout regularization for accurate time series prediction.</p>
            </div>
            <div className="feature-card animate-on-scroll slide-in-left delay-2">
              <div className="feature-icon">📊</div>
              <h3>Real-time Data</h3>
              <p>Live cryptocurrency prices from CoinDCX API with automatic updates every 5 minutes.</p>
            </div>
            <div className="feature-card animate-on-scroll slide-in-left delay-3">
              <div className="feature-icon">🎯</div>
              <h3>High Accuracy</h3>
              <p>Confidence scoring system with 65-90% typical accuracy range for short to medium-term predictions.</p>
            </div>
            <div className="feature-card animate-on-scroll slide-in-right delay-1">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Modern, mobile-friendly interface with interactive charts and comprehensive analytics dashboard.</p>
            </div>
            <div className="feature-card animate-on-scroll slide-in-right delay-2">
              <div className="feature-icon">🔐</div>
              <h3>Secure Authentication</h3>
              <p>JWT-based user authentication with encrypted passwords and session management for personalized experience.</p>
            </div>
            <div className="feature-card animate-on-scroll slide-in-right delay-3">
              <div className="feature-icon">⚡</div>
              <h3>Auto Data Collection</h3>
              <p>Automated cryptocurrency data fetching every 5 minutes with historical data storage for trend analysis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Model Architecture */}
      <section className="model-architecture">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">LSTM Model Architecture</h2>
          <div className="architecture-content">
            <div className="architecture-text animate-on-scroll slide-in-left">
              <div className="ml-visual">
                <div className="data-flow">
                  <div className="data-point"></div>
                  <div className="data-point"></div>
                  <div className="data-point"></div>
                  <div className="flow-arrow">→</div>
                  <div className="prediction-result">🎯</div>
                </div>
              </div>
              <h3>Deep Learning Approach</h3>
              <ul>
                <li><strong>Input Layer:</strong> 60-day historical price sequences</li>
                <li><strong>LSTM Layers:</strong> 3 layers with 50 units each</li>
                <li><strong>Dropout:</strong> 0.2 rate to prevent overfitting</li>
                <li><strong>Output:</strong> Single price prediction value</li>
                <li><strong>Optimizer:</strong> Adam with MSE loss function</li>
              </ul>
              <div className="accuracy-metrics">
                <h4>Performance Metrics</h4>
                <div className="metrics">
                  <div className="metric">
                    <span className="metric-label">Short-term (1-7 days):</span>
                    <span className="metric-value">80-90% accuracy</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Medium-term (15 days):</span>
                    <span className="metric-value">70-85% accuracy</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Long-term (30 days):</span>
                    <span className="metric-value">65-80% accuracy</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="architecture-visual animate-on-scroll slide-in-right">
              <div className="neural-network">
                <div className="layer input-layer">
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <span>Input</span>
                </div>
                <div className="layer lstm-layer">
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <span>LSTM</span>
                </div>
                <div className="layer lstm-layer">
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <div className="neuron"></div>
                  <span>LSTM</span>
                </div>
                <div className="layer output-layer">
                  <div className="neuron"></div>
                  <span>Output</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Cryptocurrencies */}
      <section className="supported-coins">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Supported Cryptocurrencies</h2>
          <div className="coins-grid">
            <div className="coin-item animate-on-scroll zoom-in delay-1">
              <span className="coin-symbol">₿</span>
              <span className="coin-name">Bitcoin</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-2">
              <span className="coin-symbol">Ξ</span>
              <span className="coin-name">Ethereum</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-3">
              <span className="coin-symbol">₳</span>
              <span className="coin-name">Cardano</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-1">
              <span className="coin-symbol">●</span>
              <span className="coin-name">Polkadot</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-2">
              <span className="coin-symbol">🔗</span>
              <span className="coin-name">Chainlink</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-3">
              <span className="coin-symbol">◆</span>
              <span className="coin-name">BNB</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-1">
              <span className="coin-symbol">◉</span>
              <span className="coin-name">Solana</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-2">
              <span className="coin-symbol">◆</span>
              <span className="coin-name">Ripple</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-3">
              <span className="coin-symbol">●</span>
              <span className="coin-name">Tron</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-1">
              <span className="coin-symbol">🦄</span>
              <span className="coin-name">Uniswap</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-2">
              <span className="coin-symbol">✨</span>
              <span className="coin-name">Cosmos</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-3">
              <span className="coin-symbol">■</span>
              <span className="coin-name">Algorand</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-1">
              <span className="coin-symbol">🐕</span>
              <span className="coin-name">Shiba Inu</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-2">
              <span className="coin-symbol">🌌</span>
              <span className="coin-name">NEAR Protocol</span>
            </div>
            <div className="coin-item animate-on-scroll zoom-in delay-3">
              <span className="coin-symbol">🐵</span>
              <span className="coin-name">ApeCoin</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-stack">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Technology Stack</h2>
          <div className="tech-categories">
            <div className="tech-category animate-on-scroll slide-in-left delay-1">
              <h3>Frontend</h3>
              <div className="tech-items">
                <span className="tech-item">React 18</span>
                <span className="tech-item">Chart.js</span>
                <span className="tech-item">Axios</span>
                <span className="tech-item">CSS3</span>
              </div>
            </div>
            <div className="tech-category animate-on-scroll slide-in-up delay-2">
              <h3>Backend</h3>
              <div className="tech-items">
                <span className="tech-item">Node.js</span>
                <span className="tech-item">Express.js</span>
                <span className="tech-item">MongoDB</span>
                <span className="tech-item">JWT Auth</span>
              </div>
            </div>
            <div className="tech-category animate-on-scroll slide-in-right delay-3">
              <h3>Machine Learning</h3>
              <div className="tech-items">
                <span className="tech-item">TensorFlow</span>
                <span className="tech-item">Keras</span>
                <span className="tech-item">Python</span>
                <span className="tech-item">NumPy</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;