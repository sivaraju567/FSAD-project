// AnalystLayout.jsx
// Layout component for data analyst dashboard with analytics-focused navigation

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import './AnalystLayout.css'; // Import CSS for styling

/**
 * AnalystLayout component providing the main structure for analyst pages
 * Includes navbar, sidebar with analytics tools, and main content area
 */
export default function AnalystLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sidebar menu items for analyst
  const menuItems = [
    {
      label: 'Analytics Dashboard',
      path: '/analyst',
      icon: '📊',
      category: 'Main'
    },
    {
      label: 'Election Trends',
      path: '/analyst/trends',
      icon: '📈',
      category: 'Analytics'
    },
    {
      label: 'Voter Demographics',
      path: '/analyst/demographics',
      icon: '👥',
      category: 'Analytics'
    },
    {
      label: 'Polling Station Data',
      path: '/analyst/polling',
      icon: '🏛️',
      category: 'Data'
    },
    {
      label: 'Issue Analysis',
      path: '/analyst/issues',
      icon: '🔍',
      category: 'Data'
    },
    {
      label: 'Reports & Exports',
      path: '/reports',
      icon: '📋',
      category: 'Reports'
    },
    {
      label: 'Custom Queries',
      path: '/analyst/queries',
      icon: '⚡',
      category: 'Tools'
    }
  ];

  // Toggle sidebar collapse
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="analyst-layout">
      {/* Top Navigation Bar */}
      <Navbar role="Data Analyst" />

      {/* Main Layout Container */}
      <div className="layout__container">
        {/* Sidebar Navigation */}
        <Sidebar
          menuItems={menuItems}
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
        />

        {/* Main Content Area */}
        <main className={`main-content ${sidebarCollapsed ? 'main-content--expanded' : ''}`}>
          {/* Content Header */}
          <div className="content__header">
            <div className="header__info">
              <h1 className="header__title">Analytics Dashboard</h1>
              <p className="header__subtitle">Analyze election data and generate insights</p>
            </div>

            {/* Quick Actions */}
            <div className="header__actions">
              <button className="btn btn--primary">
                <span>📊</span>
                Generate Report
              </button>
              <button className="btn btn--secondary">
                <span>📈</span>
                Export Data
              </button>
            </div>
          </div>

          {/* Page Content */}
          <div className="content__body">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="layout__footer">
        <div className="footer__content">
          <p>&copy; 2024 ElectionGuard Analytics. All rights reserved.</p>
          <div className="footer__links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/api-docs">API Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
