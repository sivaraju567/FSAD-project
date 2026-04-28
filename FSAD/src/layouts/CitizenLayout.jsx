// CitizenLayout.jsx
// Layout component for citizen dashboard with simplified navigation

import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './CitizenLayout.css'; // Import CSS for styling

/**
 * CitizenLayout component providing the main structure for citizen pages
 * Simplified layout with top navigation and main content area
 */
export default function CitizenLayout() {
  return (
    <div className="citizen-layout">
      {/* Top Navigation Bar */}
      <Navbar role="Citizen" />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Content Header */}
        <div className="content__header">
          <div className="header__info">
            <h1 className="header__title">Citizen Portal</h1>
            <p className="header__subtitle">Participate in elections and report issues</p>
          </div>

          {/* Quick Actions */}
          <div className="header__actions">
            <button className="btn btn--primary">
              <span>🚨</span>
              Report Issue
            </button>
            <button className="btn btn--secondary">
              <span>💬</span>
              Discussion Forum
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div className="content__body">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="layout__footer">
        <div className="footer__content">
          <p>&copy; 2024 ElectionGuard. All rights reserved.</p>
          <div className="footer__links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/help">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
