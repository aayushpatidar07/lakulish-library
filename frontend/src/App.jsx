/**
 * Main App Component
 * Root component with routing
 */
import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import apiService from './assets/apiService';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';
import SmartControl from './pages/SmartControl';
import Admin from './pages/Admin';

// Styles
import './styles/globals.css';

function App() {
  const [session, setSession] = useState(() => apiService.auth.getSession());
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('lakulish_theme');
    return savedTheme !== 'light';
  });

  const syncSession = useCallback(() => {
    setSession(apiService.auth.getSession());
  }, []);

  useEffect(() => {
    syncSession();

    window.addEventListener('auth-changed', syncSession);
    window.addEventListener('storage', syncSession);

    return () => {
      window.removeEventListener('auth-changed', syncSession);
      window.removeEventListener('storage', syncSession);
    };
  }, [syncSession]);

  useEffect(() => {
    const selectedTheme = isDarkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', selectedTheme);
    localStorage.setItem('lakulish_theme', selectedTheme);
  }, [isDarkMode]);

  const handleLogout = () => {
    apiService.auth.logout();
    syncSession();
  };

  const handleThemeToggle = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  const isAuthenticated = session.isAuthenticated;
  const userRole = session.user?.role || null;

  return (
    <Router>
      <div className="app">
        <Navbar 
          isAuthenticated={isAuthenticated} 
          onLogout={handleLogout}
          userRole={userRole}
          isDarkMode={isDarkMode}
          onToggleTheme={handleThemeToggle}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onAuthSuccess={syncSession} />}
            />
            <Route
              path="/register"
              element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register onAuthSuccess={syncSession} />}
            />
            <Route 
              path="/dashboard" 
              element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route path="/plans" element={<Plans />} />
            <Route 
              path="/smart-control" 
              element={isAuthenticated ? <SmartControl /> : <Navigate to="/login" />} 
            />
            <Route
              path="/admin"
              element={isAuthenticated && userRole === 'admin' ? <Admin /> : <Navigate to="/" />}
            />
            
            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Chatbot />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
