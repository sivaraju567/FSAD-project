// Sidebar.jsx
// Navigation sidebar component with collapsible sections and modern styling

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; // Import CSS for styling

/**
 * Sidebar component for navigation with collapsible sections
 * @param {Object} props - Component props
 * @param {Array} props.menuItems - Array of menu item objects
 * @param {boolean} props.collapsed - Whether sidebar is collapsed
 * @param {function} props.onToggle - Function to toggle sidebar collapse
 */
export default function Sidebar({
  menuItems = [],
  collapsed = false,
  onToggle
}) {
  const [expandedSections, setExpandedSections] = useState({});

  // Toggle section expansion
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Group menu items by category if they have a category property
  const groupedItems = menuItems.reduce((groups, item) => {
    const category = item.category || 'General';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {});

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar__header">
        <h3 className="sidebar__title">
          {!collapsed && 'Navigation'}
        </h3>
        {onToggle && (
          <button
            className="sidebar__toggle"
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? '→' : '←'}
          </button>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar__nav">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="sidebar__section">
            {/* Section Header (if multiple categories) */}
            {Object.keys(groupedItems).length > 1 && !collapsed && (
              <button
                className="sidebar__section-header"
                onClick={() => toggleSection(category)}
                aria-expanded={expandedSections[category] !== false}
              >
                <span className="section__title">{category}</span>
                <span className="section__arrow">
                  {expandedSections[category] !== false ? '▼' : '▶'}
                </span>
              </button>
            )}

            {/* Section Items */}
            <ul className={`sidebar__list ${Object.keys(groupedItems).length > 1 && expandedSections[category] === false ? 'sidebar__list--collapsed' : ''}`}>
              {items.map((item) => (
                <li key={item.path} className="sidebar__item">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `sidebar__link ${isActive ? 'sidebar__link--active' : ''} ${collapsed ? 'sidebar__link--collapsed' : ''}`
                    }
                    title={collapsed ? item.label : ''}
                  >
                    <span className="sidebar__icon">{item.icon || '•'}</span>
                    {!collapsed && (
                      <span className="sidebar__text">{item.label}</span>
                    )}
                    {item.badge && !collapsed && (
                      <span className="sidebar__badge">{item.badge}</span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar__footer">
        {!collapsed && (
          <div className="sidebar__info">
            <p className="info__text">Election Monitoring System</p>
            <p className="info__version">v1.0.0</p>
          </div>
        )}
      </div>
    </aside>
  );
}
