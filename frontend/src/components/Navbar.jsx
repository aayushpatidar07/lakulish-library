/**
 * Navigation Bar Component
 * Sticky premium navigation with responsive menu and user actions.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const navigationItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Features', href: '/#features' },
  { label: 'Smart Control', href: '/#smart-control' },
  { label: 'Plans', href: '/#plans' },
  { label: 'Reviews', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' }
];

function Navbar({ isAuthenticated, onLogout, userRole, isDarkMode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <span className="brand-mark">LL</span>
          <span className="brand-text">
            <strong>Lakulish Library</strong>
            <small>AI Powered Smart Study Space</small>
          </span>
        </Link>

        <button
          type="button"
          className={`hamburger ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-panel ${mobileOpen ? 'active' : ''}`}>
          <ul className="navbar-menu">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={closeMobileMenu}>
                  {item.label}
                </a>
              </li>
            ))}
            {isAuthenticated && (
              <li>
                <Link to="/dashboard" onClick={closeMobileMenu}>
                  Dashboard
                </Link>
              </li>
            )}
            {isAuthenticated && userRole === 'admin' && (
              <li>
                <Link to="/admin" onClick={closeMobileMenu}>
                  Admin
                </Link>
              </li>
            )}
          </ul>

          <div className="navbar-user">
            <button type="button" className="theme-toggle" onClick={onToggleTheme}>
              {isDarkMode ? 'Light' : 'Dark'}
            </button>

            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-secondary" onClick={closeMobileMenu}>
                  My Account
                </Link>
                <button type="button" className="btn btn-danger" onClick={onLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" onClick={closeMobileMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" onClick={closeMobileMenu}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
