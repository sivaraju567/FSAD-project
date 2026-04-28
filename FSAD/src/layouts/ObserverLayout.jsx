// ObserverLayout.jsx
// Layout component for election observer dashboard with monitoring-focused navigation

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import './ObserverLayout.css'; // Import CSS for styling

/**
 * ObserverLayout component providing the main structure for observer pages
 * Includes navbar, sidebar with monitoring tools, and main content area
 */
export default function ObserverLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sidebar menu items for observer
  const menuItems = [
    {
      label: 'Observer Dashboard',
      path: '/observer',
      icon: '📊',
      category: 'Main'
    },
    {
      label: 'Assigned Stations',
      path: '/observer/stations',
      icon: '🏛️',
      category: 'Monitoring'
    },
    {
      label: 'Live Monitoring',
      path: '/observer/live',
      icon: '👁️',
      category: 'Monitoring'
    },
    {
      label: 'Report Issues',
      path: '/report-issue',
      icon: '🚨',
      category: 'Actions'
    },
    {
      label: 'Observation Log',
      path: '/observer/log',
      icon: '📝',
      category: 'Records'
    },
    {
      label: 'Guidelines',
      path: '/observer/guidelines',
      icon: '📋',
      category: 'Resources'
    },
    {
      label: 'Contact Support',
      path: '/observer/support',
      icon: '📞',
      category: 'Resources'
    }
  ];

  // Toggle sidebar collapse
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="observer-layout">
      {/* Top Navigation Bar */}
      <Navbar role="Election Observer" />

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
              <h1 className="header__title">Election Observer Portal</h1>
              <p className="header__subtitle">Monitor election processes and ensure transparency</p>
            </div>

            {/* Quick Actions */}
            <div className="header__actions">
              <button className="btn btn--primary">
                <span>🚨</span>
                Report Issue
              </button>
              <button className="btn btn--secondary">
                <span>📝</span>
                Log Observation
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
          <p>&copy; 2024 ElectionGuard Observer Network. All rights reserved.</p>
          <div className="footer__links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/observer-manual">Observer Manual</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
