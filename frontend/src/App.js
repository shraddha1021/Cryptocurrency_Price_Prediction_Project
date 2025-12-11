import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import CoinAnalysis from './components/CoinAnalysis';
import Login from './components/Login';
import Register from './components/Register';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // Always start with home page
  if (currentPage === 'home' && !user) {
    return (
      <ErrorBoundary>
        <Home 
          user={user} 
          onLogin={handleLogin}
          onShowLogin={() => setCurrentPage('login')}
          onShowRegister={() => setCurrentPage('register')}
        />
      </ErrorBoundary>
    );
  }

  if (currentPage === 'login' && !user) {
    return (
      <ErrorBoundary>
        <Login 
          onLogin={handleLogin} 
          switchToRegister={() => setCurrentPage('register')}
          goHome={() => setCurrentPage('home')}
        />
      </ErrorBoundary>
    );
  }

  if (currentPage === 'register' && !user) {
    return (
      <ErrorBoundary>
        <Register 
          onLogin={handleLogin} 
          switchToLogin={() => setCurrentPage('login')}
          goHome={() => setCurrentPage('home')}
        />
      </ErrorBoundary>
    );
  }

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>🚀 Cryptocurrency Price Prediction</h2>
        </div>
        <div className="nav-links">
          <button 
            className={currentPage === 'home' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setCurrentPage('home')}
          >
            🏠 Home
          </button>
          {user ? (
            <>
              <button 
                className={currentPage === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
                onClick={() => setCurrentPage('dashboard')}
              >
                📊 Dashboard
              </button>
              <button 
                className={currentPage === 'analysis' ? 'nav-btn active' : 'nav-btn'}
                onClick={() => setCurrentPage('analysis')}
              >
                📈 Coin Analysis
              </button>
              <button 
                className={currentPage === 'about' ? 'nav-btn active' : 'nav-btn'}
                onClick={() => setCurrentPage('about')}
              >
                ℹ️ About
              </button>
              <div className="user-info">
                <div className="welcome-msg">
                  <span className="user-icon">👤</span>
                  <span className="welcome-text">Welcome, <strong>{user.username}</strong></span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                  <span className="logout-icon">🚪</span>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <button 
                className={currentPage === 'login' ? 'nav-btn active' : 'nav-btn'}
                onClick={() => setCurrentPage('login')}
              >
                🔑 Login
              </button>
              <button 
                className={currentPage === 'register' ? 'nav-btn active' : 'nav-btn'}
                onClick={() => setCurrentPage('register')}
              >
                📝 Register
              </button>
            </>
          )}
        </div>
      </nav>

      <main className={currentPage === 'home' || currentPage === 'about' ? 'main-content' : 'main-content with-padding'}>
        <ErrorBoundary>
          {currentPage === 'home' && <Home user={user} />}
          {currentPage === 'about' && user && <About />}
          {currentPage === 'dashboard' && user && <Dashboard />}
          {currentPage === 'analysis' && user && <CoinAnalysis />}
        </ErrorBoundary>
      </main>

      <footer className="footer">
        <p>© Cryptocurrency Price Prediction </p>
      </footer>
    </div>
  );
}

export default App;