/**
 * Hero Section Component
 * Main landing section with call to action
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero({ isAuthenticated }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Welcome to <span className="text-accent">Lakulish Library</span>
        </h1>
        <p className="hero-subtitle">
          Experience the Future of Learning with AI-Powered Smart Facilities
        </p>
        
        <div className="hero-features">
          <div className="feature-item">
            <span className="feature-icon">🌟</span>
            <p>Premium Facilities</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📱</span>
            <p>Smart Control</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🤖</span>
            <p>AI Assistant</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💎</span>
            <p>Luxury Experience</p>
          </div>
        </div>

        <div className="hero-actions">
          {!isAuthenticated ? (
            <>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
              <Link to="/plans" className="btn btn-secondary">
                View Plans
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Animated Background */}
      <div className="hero-background">
        <div className="glow-sphere"></div>
        <div className="glow-sphere glow-2"></div>
      </div>
    </section>
  );
}

export default Hero;
