// Navbar.jsx
// Main navigation component with role-based tabs and user information

import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css'; // Import CSS for styling

/**
 * Navbar component that displays navigation tabs based on user role
 * @param {Object} props - Component props
 * @param {string} props.role - User role (Admin, Citizen, Election Observer, Data Analyst)
 */
export default function Navbar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const storedUser = localStorage.getItem('user');

  // Get user display information
  let displayName = 'User';
  let username = 'user';
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      displayName = user.displayName || user.username || 'User';
      username = user.username || 'user';
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
  }

  // Handle user logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Define navigation tabs based on user role
  const getNavTabs = () => {
    const baseTabs = [
      { label: 'Home', path: '/', icon: '🏠' }
    ];

    const roleTabs = {
      'Admin': [
        { label: 'Dashboard', path: '/admin', icon: '📊' },
        { label: 'Manage Users', path: '/admin/users', icon: '👥' },
        { label: 'User Feedback', path: '/admin/issues', icon: '🚨' },
        { label: 'System Settings', path: '/admin/settings', icon: '⚙️' }
      ],
      'Citizen': [
        { label: 'Dashboard', path: '/citizen', icon: '📊' },
        { label: 'Report Issue', path: '/report-issue', icon: '🚨' },
        { label: 'Discussion Forum', path: '/forum', icon: '💬' }
      ],
      'Election Observer': [
        { label: 'Dashboard', path: '/observer', icon: '📊' },
        { label: 'Monitor Stations', path: '/observer/stations', icon: '👁️' },
        { label: 'Report Issue', path: '/report-issue', icon: '🚨' }
      ],
      'Data Analyst': [
        { label: 'Dashboard', path: '/analyst', icon: '📊' },
        { label: 'Reports', path: '/reports', icon: '📋' },
        { label: 'Report Issue', path: '/report-issue', icon: '🚨' }
      ]
    };

    return [...baseTabs, ...(roleTabs[role] || [])];
  };

  const navTabs = getNavTabs();

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* Brand/Logo */}
        <div className="navbar__brand">
          <div className="brand__logo">🗳️</div>
          <div className="brand__text">ElectionGuard</div>
        </div>

        {/* Desktop Navigation */}
        <nav className="navbar__nav">
          {navTabs.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav__link ${isActive ? 'nav__link--active' : ''}`
              }
            >
              <span className="nav__icon">{item.icon}</span>
              <span className="nav__text">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Actions */}
        <div className="navbar__actions">
          {storedUser ? (
            <>
              <div className="user__info">
                <span className="user__greeting">Welcome, {displayName}</span>
                <span className="user__role">({role})</span>
              </div>

              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={handleLogout}
                title="Logout"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn--primary btn--small"
              onClick={() => navigate('/login')}
              title="Login"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span className="toggle__line"></span>
          <span className="toggle__line"></span>
          <span className="toggle__line"></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="navbar__mobile-menu">
          {navTabs.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mobile-menu__icon">{item.icon}</span>
              <span className="mobile-menu__text">{item.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
