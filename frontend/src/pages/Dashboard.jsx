/**
 * Dashboard Page
 * User dashboard with subscription info and device control
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiService from '../assets/apiService';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUserData = useCallback(async () => {
    try {
      const userData = await apiService.auth.getProfile();
      setUser(userData.user);

      const subData = await apiService.subscriptions.getCurrent();
      setSubscription(subData.subscription);
    } catch (err) {
      setError(err.message || 'Failed to load user data');
      if (err.message.includes('401')) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const getRemainingDaysClass = (days) => {
    if (days > 15) return 'status-good';
    if (days > 7) return 'status-warning';
    return 'status-danger';
  };

  const renewalReminder =
    subscription && subscription.days_remaining <= 7
      ? `Your ${subscription.plan.name} membership expires in ${subscription.days_remaining} day(s).`
      : '';

  const seatSuggestion = subscription?.plan?.name === 'Premium'
    ? 'Best seat suggestion: Silent Study Zone, Row B, Seat 12 (highest comfort score right now).'
    : 'Upgrade to Premium for real-time best seat recommendations.';

  if (loading) return <div className="dashboard"><div className="loading-spinner">Loading...</div></div>;

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Welcome back, {user?.full_name || user?.username}! 👋</h1>

        {error && <div className="error-message">{error}</div>}
        {renewalReminder && <div className="notice-message">{renewalReminder} Renew from Plans to avoid interruption.</div>}

        <div className="dashboard-grid">
          {/* User Profile Card */}
          <div className="dashboard-card animate-fadeIn">
            <h2>📋 Profile Information</h2>
            <div className="profile-info">
              <p><strong>Username:</strong> {user?.username}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Full Name:</strong> {user?.full_name || 'Not set'}</p>
              <p><strong>Phone:</strong> {user?.phone || 'Not set'}</p>
              <button className="btn btn-secondary" onClick={fetchUserData}>Refresh Profile</button>
            </div>
          </div>

          {/* Subscription Card */}
          <div className="dashboard-card animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <h2>🎟️ Membership Status</h2>
            {subscription ? (
              <div className="subscription-info">
                <div className="plan-badge">{subscription.plan.name}</div>
                <p className="plan-price">₹{subscription.plan.price}/month</p>
                <p><strong>Start Date:</strong> {new Date(subscription.start_date).toLocaleDateString()}</p>
                <p><strong>Expiry Date:</strong> {new Date(subscription.end_date).toLocaleDateString()}</p>
                
                <div className={`days-remaining ${getRemainingDaysClass(subscription.days_remaining)}`}>
                  <strong>{subscription.days_remaining} days</strong> remaining
                </div>

                <div className="subscription-features">
                  <strong>Features:</strong>
                  <ul>
                    {subscription.plan.features.map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>

                {subscription.days_remaining <= 7 && (
                  <Link to="/plans" className="btn btn-primary">Renew Now</Link>
                )}
              </div>
            ) : (
              <div>
                <p>No active subscription</p>
                <Link to="/plans" className="btn btn-primary">Choose a Plan</Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <h2>⚡ Quick Actions</h2>
            <div className="quick-actions">
              <Link to="/plans" className="action-button">
                <span>📱</span>
                <div>
                  <strong>View Plans</strong>
                  <p>Upgrade or manage subscription</p>
                </div>
              </Link>
              {subscription && subscription.plan.name === 'Premium' && (
                <Link to="/smart-control" className="action-button">
                  <span>🎛️</span>
                  <div>
                    <strong>Smart Control</strong>
                    <p>Control devices (fan, lights)</p>
                  </div>
                </Link>
              )}
              <a href="/#facilities" className="action-button">
                <span>🏢</span>
                <div>
                  <strong>Facilities</strong>
                  <p>Check available facilities</p>
                </div>
              </a>
              <button className="action-button" onClick={fetchUserData}>
                <span>🔐</span>
                <div>
                  <strong>Settings</strong>
                  <p>Refresh account details</p>
                </div>
              </button>
            </div>
          </div>

          <div className="dashboard-card animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <h2>🪑 Seat Recommendation</h2>
            <p>{seatSuggestion}</p>
          </div>
        </div>

        {/* Premium Upgrade CTA */}
        {subscription && subscription.plan.name === 'Basic' && (
          <div className="upgrade-cta">
            <h3>✨ Upgrade to Premium</h3>
            <p>Get access to smart device control, 24/7 access, and more!</p>
            <Link to="/plans" className="btn btn-primary">Upgrade Now</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
