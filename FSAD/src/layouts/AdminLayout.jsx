// AdminLayout.jsx
// Layout component for admin dashboard with sidebar navigation and main content area

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import './AdminLayout.css'; // Import CSS for styling

/**
 * AdminLayout component providing the main structure for admin pages
 * Includes navbar, collapsible sidebar, and main content area
 */
export default function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sidebar menu items for admin
  const menuItems = [
    {
      label: 'Dashboard Overview',
      path: '/admin',
      icon: '📊',
      category: 'Main'
    },
    {
      label: 'User Management',
      path: '/admin/users',
      icon: '👥',
      category: 'Management'
    },
    {
      label: 'System Settings',
      path: '/admin/settings',
      icon: '⚙️',
      category: 'Management'
    },
    {
      label: 'Reports',
      path: '/admin/reports',
      icon: '📋',
      category: 'Analytics'
    },
    {
      label: 'Audit Logs',
      path: '/admin/logs',
      icon: '📝',
      category: 'Analytics'
    },
    {
      label: 'Issue Management',
      path: '/admin/issues',
      icon: '🚨',
      category: 'Operations',
      badge: '12' // Dynamic badge for active issues
    },
    {
      label: 'Election Monitoring',
      path: '/admin/monitoring',
      icon: '👁️',
      category: 'Operations'
    }
  ];

  // Toggle sidebar collapse
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="admin-layout">
      {/* Top Navigation Bar */}
      <Navbar role="Admin" />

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
              <h1 className="header__title">Admin Dashboard</h1>
              <p className="header__subtitle">Manage system operations and monitor election activities</p>
            </div>

            {/* Quick Actions */}
            <div className="header__actions">
              <button className="btn btn--primary">
                <span>📊</span>
                Generate Report
              </button>
              <button className="btn btn--secondary">
                <span>⚙️</span>
                Settings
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
          <p>&copy; 2024 ElectionGuard. All rights reserved.</p>
          <div className="footer__links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/support">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
