// Dashboard.jsx
// General dashboard layout component that can be used across different roles

import React from 'react';
import Navbar from '../components/Navbar';
import './Dashboard.css'; // Import layout-specific CSS
import '../styles/dashboard.css'; // Import shared dashboard card styles

/**
 * Dashboard component providing a general layout for dashboard pages
 * Can be customized based on user role
 */
export default function Dashboard({ role = 'User', children }) {
  // Get role-specific styling and content
  const getRoleConfig = () => {
    const configs = {
      'Admin': {
        title: 'System Administration',
        subtitle: 'Manage and monitor the election system',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        accentColor: '#667eea'
      },
      'Citizen': {
        title: 'Citizen Dashboard',
        subtitle: 'Your gateway to election participation',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        accentColor: '#667eea'
      },
      'Election Observer': {
        title: 'Observer Dashboard',
        subtitle: 'Monitor and ensure election integrity',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        accentColor: '#10b981'
      },
      'Data Analyst': {
        title: 'Analytics Dashboard',
        subtitle: 'Data-driven election insights',
        gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        accentColor: '#f59e0b'
      }
    };

    return configs[role] || configs['Citizen'];
  };

  const config = getRoleConfig();

  return (
    <div className="dashboard">
      {/* Top Navigation Bar */}
      <Navbar role={role} />

      {/* Main Content Area */}
      <main className="dashboard__main">
        {/* Hero Section */}
        <section
          className="dashboard__hero"
          style={{ background: config.gradient }}
        >
          <div className="hero__content">
            <h1 className="hero__title">{config.title}</h1>
            <p className="hero__subtitle">{config.subtitle}</p>

            {/* Quick Stats */}
            <div className="hero__stats">
              <div className="stat">
                <div className="stat__value">98%</div>
                <div className="stat__label">System Uptime</div>
              </div>
              <div className="stat">
                <div className="stat__value">24/7</div>
                <div className="stat__label">Monitoring</div>
              </div>
              <div className="stat">
                <div className="stat__value">15min</div>
                <div className="stat__label">Response Time</div>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="dashboard__content">
          <div className="content__container">
            {children}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="dashboard__footer">
        <div className="footer__content">
          <p>&copy; 2024 ElectionGuard. Secure. Transparent. Democratic.</p>
          <div className="footer__links">
            <a href="/privacy">Privacy</a>
            <a href="/security">Security</a>
            <a href="/support">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
