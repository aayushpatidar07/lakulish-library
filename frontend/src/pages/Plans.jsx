/**
 * Plans Page
 * Membership plans and subscription management
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../assets/apiService';
import './Plans.css';

function Plans() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [upiAddress, setUpiAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await apiService.subscriptions.getPlans();
      setPlans(response.plans);
    } catch (err) {
      setError('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async (plan) => {
    try {
      const response = await apiService.subscriptions.create(plan.id);
      setSelectedPlan(response.subscription);
      setShowPayment(true);
    } catch (err) {
      if ((err.message || '').includes('401')) {
        navigate('/login');
        return;
      }
      setError(err.message || 'Failed to create subscription');
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await apiService.subscriptions.processPayment(
        selectedPlan.id,
        upiAddress
      );
      alert('Payment successful! Your subscription is now active.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Payment failed');
    }
  };

  if (loading) {
    return <div className="plans-page"><div className="loading-spinner">Loading plans...</div></div>;
  }

  return (
    <div className="plans-page">
      <div className="container">
        <h1>Choose Your Perfect Plan</h1>
        <p className="subtitle">Select the plan that fits your needs</p>

        {error && <div className="error-message">{error}</div>}

        {!showPayment ? (
          <div className="plans-grid">
            {plans.map((plan) => (
              <div key={plan.id} className={`plan-card animate-fadeIn ${plan.name === 'Premium' ? 'featured' : ''}`}>
                {plan.name === 'Premium' && <div className="popular-badge">⭐ MOST POPULAR</div>}
                
                <h2>{plan.name}</h2>
                <p className="description">{plan.description}</p>
                
                <div className="price">
                  <span className="currency">₹</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">/month</span>
                </div>

                <div className="duration">
                  <strong>{plan.duration_days} days</strong> access
                </div>

                <ul className="features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="checkmark">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className="btn btn-primary"
                  onClick={() => handleSelectPlan(plan)}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="payment-section animate-fadeIn">
            <div className="payment-card">
              <h2>Complete Payment</h2>
              
              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-item">
                  <span>{selectedPlan.plan.name} Plan</span>
                  <span className="price">₹{selectedPlan.plan.price}</span>
                </div>
                <div className="summary-item">
                  <span>Duration</span>
                  <span>{selectedPlan.plan.duration_days} days</span>
                </div>
                <div className="summary-total">
                  <span>Total Amount</span>
                  <span className="price">₹{selectedPlan.plan.price}</span>
                </div>
              </div>

              <form onSubmit={handlePayment}>
                <div className="form-group">
                  <label>UPI Address</label>
                  <input
                    type="text"
                    placeholder="user@upi"
                    value={upiAddress}
                    onChange={(e) => setUpiAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="payment-methods">
                  <p><strong>Demo UPI Addresses:</strong></p>
                  <ul>
                    <li>test@okhdfcbank</li>
                    <li>demo@ybl</li>
                    <li>user@paytm</li>
                  </ul>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowPayment(false)}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Complete Payment
                  </button>
                </div>
              </form>

              <div className="security-info">
                <p>🔒 Your payment is secure and encrypted</p>
                <p>This is a demo payment. No actual charge will be made.</p>
              </div>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="comparison-section">
          <h2>Feature Comparison</h2>
          <div className="comparison-table">
            <table>
              <thead>
                <tr>
                  <th>Features</th>
                  {plans.map(plan => (
                    <th key={plan.id}>{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Library Access</td>
                  <td>Open 24 hours*</td>
                  <td>Open 24 hours* + priority</td>
                </tr>
                <tr>
                  <td>Smart Device Control</td>
                  <td>❌</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td>Priority Seating</td>
                  <td>❌</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td>Advanced Facilities</td>
                  <td>Limited</td>
                  <td>All</td>
                </tr>
                <tr>
                  <td>Premium Support</td>
                  <td>❌</td>
                  <td>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plans;
