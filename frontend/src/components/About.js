import React, { useEffect } from 'react';
import './About.css';

const About = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about animated-page">
      {/* Project Overview */}
      <section className="about-hero">
        <div className="container">
          <h1 className="animate-on-scroll fade-in-up">About Our Project</h1>
          <p className="hero-subtitle animate-on-scroll fade-in-up delay-1">Advanced Cryptocurrency Price Prediction using LSTM Neural Networks</p>
        </div>
      </section>

      {/* Project Team */}
      <section className="project-team">
        <div className="container">
          <div className="team-grid">
            <div className="head-card animate-on-scroll slide-in-left">
              <div className="head-avatar">
                <img src={require('../images/Dr.R.R.Yellikar.jpeg')} alt="Dr. R.R. Yellikar" className="avatar-image" />
              </div>
              <div className="head-info">
                <h2>Project Head</h2>
                <h3>Dr. R.R.Yellikar</h3>
                <p className="head-title">Professor & Research Supervisor</p>
                <div className="head-details">
                  <div className="detail-item">
                    <span className="detail-icon">🎓</span>
                    <span>Computer Science & Engineering</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🔬</span>
                    <span>Machine Learning Research</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📊</span>
                    <span>Data Analytics & AI</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="head-card animate-on-scroll slide-in-right">
              <div className="head-avatar">
                <img src={require('../images/Prof.S.M.Gungewale.jpeg')} alt="Prof. S.M. Gungewale" className="avatar-image" />
              </div>
              <div className="head-info">
                <h2>Under Guidance</h2>
                <h3>Prof. S.M. Gungewale</h3>
                <p className="head-title">Guide & Mentor</p>
                <div className="head-details">
                  <div className="detail-item">
                    <span className="detail-icon">🎓</span>
                    <span>Computer Science & Engineering</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🔬</span>
                    <span>Research & Development</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📊</span>
                    <span>Academic Supervision</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Team */}
      <section className="student-team">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Student Team</h2>
          <div className="students-grid">
            <div className="student-card animate-on-scroll zoom-in delay-1">
              <div className="student-avatar">
                <img src={require('../images/Arpita Patil.jpeg')} alt="Arpita Patil" className="student-image" />
              </div>
              <div className="student-info">
                <h3>Arpita Patil</h3>
                <p className="student-role">Team Leader</p>
              </div>
            </div>
            <div className="student-card animate-on-scroll zoom-in delay-2">
              <div className="student-avatar">
                <img src={require('../images/Ankita Patil.jpeg')} alt="Ankita Patil" className="student-image" />
              </div>
              <div className="student-info">
                <h3>Ankita Patil</h3>
                <p className="student-role">Team Member</p>
              </div>
            </div>
            <div className="student-card animate-on-scroll zoom-in delay-3">
              <div className="student-avatar">
                <img src={require('../images/Smita patil.jpeg')} alt="Smita Patil" className="student-image" />
              </div>
              <div className="student-info">
                <h3>Smita Patil</h3>
                <p className="student-role">Team Member</p>
              </div>
            </div>
            <div className="student-card animate-on-scroll zoom-in delay-4">
              <div className="student-avatar">
                <img src={require('../images/Priti Mokashe.jpeg')} alt="Priti Mokashe" className="student-image" />
              </div>
              <div className="student-info">
                <h3>Priti Mokashe</h3>
                <p className="student-role">Team Member</p>
              </div>
            </div>
            <div className="student-card animate-on-scroll zoom-in delay-5">
              <div className="student-avatar">
                <img src={require('../images/Shraddha Shingade.jpeg')} alt="Shraddha Shingade" className="student-image" />
              </div>
              <div className="student-info">
                <h3>Shraddha Shingade</h3>
                <p className="student-role">Team Member</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="project-details">
        <div className="container">
          <h2 className="animate-on-scroll fade-in-up">Project Overview</h2>
          <div className="details-grid">
            <div className="detail-card animate-on-scroll slide-in-up delay-1">
              <div className="card-icon">🎯</div>
              <h3>Objective</h3>
              <p>Develop an accurate cryptocurrency price prediction system using advanced LSTM neural networks to help investors make informed decisions.</p>
            </div>
            <div className="detail-card animate-on-scroll slide-in-up delay-2">
              <div className="card-icon">🔧</div>
              <h3>Methodology</h3>
              <p>Implementation of deep learning algorithms with real-time data processing, featuring a user-friendly web interface for seamless interaction.</p>
            </div>
            <div className="detail-card animate-on-scroll slide-in-up delay-3">
              <div className="card-icon">📈</div>
              <h3>Impact</h3>
              <p>Providing 85% prediction accuracy across 17+ cryptocurrencies, enabling better investment strategies and market analysis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="tech-specs">
        <div className="container">
          <h2>Technical Specifications</h2>
          <div className="specs-content">
            <div className="specs-list">
              <div className="spec-item">
                <h4>Machine Learning Model</h4>
                <ul>
                  <li>LSTM Neural Network with 3 layers</li>
                  <li>60-day sequence length for pattern recognition</li>
                  <li>Dropout regularization (0.2) to prevent overfitting</li>
                  <li>Adam optimizer with MSE loss function</li>
                </ul>
              </div>
              <div className="spec-item">
                <h4>Data Processing</h4>
                <ul>
                  <li>Real-time data from CoinDCX API</li>
                  <li>MinMaxScaler for data normalization</li>
                  <li>Automated data collection every 5 minutes</li>
                  <li>Historical data storage in MongoDB</li>
                </ul>
              </div>
              <div className="spec-item">
                <h4>System Architecture</h4>
                <ul>
                  <li>React.js frontend with responsive design</li>
                  <li>Node.js backend with Express framework</li>
                  <li>MongoDB database for data persistence</li>
                  <li>JWT authentication for secure access</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Timeline */}
      <section className="project-timeline">
        <div className="container">
          <h2>Development Timeline</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">1</div>
              <div className="timeline-content">
                <h4>Research & Planning</h4>
                <p>Literature review, technology selection, and system architecture design</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">2</div>
              <div className="timeline-content">
                <h4>Model Development</h4>
                <p>LSTM neural network implementation and training with historical data</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">3</div>
              <div className="timeline-content">
                <h4>System Integration</h4>
                <p>Backend API development, database setup, and real-time data integration</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">4</div>
              <div className="timeline-content">
                <h4>Frontend Development</h4>
                <p>User interface design, authentication system, and responsive web application</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info">
        <div className="container">
          <h2>Project Information</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">🏛️</div>
              <h3>Institution</h3>
              <p>Department of Computer Science</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Academic Support</h3>
              <p>Research & Development Team</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">🔬</div>
              <h3>Research Area</h3>
              <p>Machine Learning & Financial Technology</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;