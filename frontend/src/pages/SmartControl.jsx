/**
 * SmartControl Page
 * IoT device control panel for premium users
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../assets/apiService';
import './SmartControl.css';

function SmartControl() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const response = await apiService.devices.getAll();
      setDevices(response.devices);
    } catch (err) {
      setError(err.message || 'Failed to load devices');
    } finally {
      setLoading(false);
    }
  };

  const handleDeviceControl = async (device, { status, value }) => {
    try {
      await apiService.devices.control(device.id, { status, value });
      
      // Update local state
      setDevices(devices.map(d => 
        d.id === device.id ? { ...d, status, value } : d
      ));
    } catch (err) {
      setError(err.message || 'Failed to control device');
    }
  };

  if (loading) {
    return <div className="smart-control"><div className="loading-spinner">Loading devices...</div></div>;
  }

  return (
    <div className="smart-control">
      <div className="container">
        <h1>🎛️ Smart Control Panel</h1>
        <p className="subtitle">Control your library environment in real-time</p>

        {error && <div className="error-message">{error}</div>}
        {error && error.toLowerCase().includes('premium') && (
          <div className="upgrade-panel">
            <p>Upgrade to Premium to unlock smart control access.</p>
            <Link to="/plans" className="btn btn-primary">View Premium Plans</Link>
          </div>
        )}

        <div className="devices-grid">
          {devices.map((device) => (
            <div key={device.id} className="device-card animate-fadeIn">
              <div className="device-header">
                <h2>{device.device_name}</h2>
                <span className={`device-status ${device.status}`}>
                  {device.status === 'on' ? '🟢 ON' : '⚫ OFF'}
                </span>
              </div>

              <div className="device-content">
                {device.device_type === 'light' && (
                  <LightControl device={device} onControl={handleDeviceControl} />
                )}
                {device.device_type === 'fan' && (
                  <FanControl device={device} onControl={handleDeviceControl} />
                )}
              </div>

              <div className="device-info">
                <p>
                  <strong>Last Updated:</strong><br/>
                  {new Date(device.last_updated).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {devices.length === 0 && (
          <div className="no-devices">
            <p>No devices found. Pair a device to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

function LightControl({ device, onControl }) {
  const toggleLight = () => {
    const newStatus = device.status === 'on' ? 'off' : 'on';
    onControl(device, { status: newStatus, value: device.value });
  };

  return (
    <div className="control-panel">
      <div className="control-icon">💡</div>
      <p className="control-label">Light Control</p>
      
      <button 
        className={`toggle-button ${device.status}`}
        onClick={toggleLight}
      >
        {device.status === 'on' ? 'Turn OFF' : 'Turn ON'}
      </button>

      <div className="brightness-control">
        <label>Brightness: {device.value}%</label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={device.value}
          onChange={(e) => onControl(device, { status: device.status, value: parseInt(e.target.value) })}
        />
      </div>
    </div>
  );
}

function FanControl({ device, onControl }) {
  const speeds = [
    { value: 1, label: 'Low' },
    { value: 2, label: 'Medium' },
    { value: 3, label: 'High' }
  ];

  const toggleFan = () => {
    const newStatus = device.status === 'on' ? 'off' : 'on';
    onControl(device, { status: newStatus, value: device.value });
  };

  return (
    <div className="control-panel">
      <div className="control-icon">🌀</div>
      <p className="control-label">Fan Control</p>
      
      <button 
        className={`toggle-button ${device.status}`}
        onClick={toggleFan}
      >
        {device.status === 'on' ? 'Turn OFF' : 'Turn ON'}
      </button>

      {device.status === 'on' && (
        <div className="speed-control">
          <label>Speed</label>
          <div className="speed-buttons">
            {speeds.map(speed => (
              <button 
                key={speed.value}
                className={`speed-btn ${device.value === speed.value ? 'active' : ''}`}
                onClick={() => onControl(device, { status: device.status, value: speed.value })}
              >
                {speed.label}
              </button>
            ))}
          </div>
          <p className="current-speed">Current: {speeds[device.value - 1]?.label || 'Off'}</p>
        </div>
      )}
    </div>
  );
}

export default SmartControl;
