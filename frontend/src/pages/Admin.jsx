/**
 * Admin Dashboard
 * Manage users, subscriptions and usage stats.
 */
import React, { useCallback, useEffect, useState } from 'react';
import apiService from '../assets/apiService';
import './Admin.css';

function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const loadAdminData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const [statsResponse, usersResponse, subscriptionsResponse] = await Promise.all([
        apiService.admin.getStats(),
        apiService.admin.getUsers(),
        apiService.admin.getSubscriptions()
      ]);

      setStats(statsResponse.stats);
      setUsers(usersResponse.users);
      setSubscriptions(subscriptionsResponse.subscriptions);
    } catch (err) {
      setError(err.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleDeactivateUser = async (userId) => {
    try {
      setActionLoading(true);
      await apiService.admin.deactivateUser(userId);
      await loadAdminData();
    } catch (err) {
      setError(err.message || 'Unable to deactivate user.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    const confirmed = window.confirm('Delete this user permanently?');
    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(true);
      await apiService.admin.deleteUser(userId);
      await loadAdminData();
    } catch (err) {
      setError(err.message || 'Unable to delete user.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelSubscription = async (subscriptionId) => {
    try {
      setActionLoading(true);
      await apiService.admin.cancelSubscription(subscriptionId);
      await loadAdminData();
    } catch (err) {
      setError(err.message || 'Unable to cancel subscription.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="loading-spinner">Loading admin panel...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <h1>Admin Control Center</h1>
        <p className="subtitle">Manage members, subscriptions and usage.</p>

        {error && <div className="error-message">{error}</div>}

        {stats && (
          <section className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p>{stats.total_users}</p>
            </div>
            <div className="stat-card">
              <h3>Active Users</h3>
              <p>{stats.active_users}</p>
            </div>
            <div className="stat-card">
              <h3>Active Subscriptions</h3>
              <p>{stats.active_subscriptions}</p>
            </div>
            <div className="stat-card">
              <h3>Premium Members</h3>
              <p>{stats.premium_active}</p>
            </div>
          </section>
        )}

        <section className="admin-section">
          <h2>Users</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{user.is_active ? 'Active' : 'Inactive'}</td>
                    <td>
                      <div className="action-buttons">
                        {user.role !== 'admin' && (
                          <button
                            className="btn btn-secondary"
                            disabled={actionLoading || !user.is_active}
                            onClick={() => handleDeactivateUser(user.id)}
                          >
                            Deactivate
                          </button>
                        )}
                        {user.role !== 'admin' && (
                          <button
                            className="btn btn-danger"
                            disabled={actionLoading}
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-section">
          <h2>Subscriptions</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Expiry</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((subscription) => (
                  <tr key={subscription.id}>
                    <td>{subscription.username}</td>
                    <td>{subscription.plan?.name || 'Unknown'}</td>
                    <td>{subscription.status}</td>
                    <td>{new Date(subscription.end_date).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-danger"
                        disabled={actionLoading || subscription.status === 'cancelled'}
                        onClick={() => handleCancelSubscription(subscription.id)}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Admin;
