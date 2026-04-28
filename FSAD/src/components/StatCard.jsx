// StatCard.jsx
// Statistics card component with modern design and trend indicators

import React from 'react';
import './StatCard.css'; // Import CSS for styling

/**
 * StatCard component for displaying statistics with optional trends and icons
 * @param {Object} props - Component props
 * @param {string} props.title - Card title
 * @param {string|number} props.value - Main value to display
 * @param {string} props.unit - Unit suffix (e.g., '%', '$')
 * @param {string} props.icon - Icon emoji or symbol
 * @param {string} props.trend - Trend direction ('up', 'down', 'stable')
 * @param {string|number} props.change - Change value
 * @param {string} props.changeLabel - Label for change (e.g., 'from last week')
 * @param {string} props.color - Theme color ('primary', 'success', 'warning', 'danger')
 */
export default function StatCard({
  title,
  value,
  unit = '',
  icon,
  trend,
  change,
  changeLabel,
  color = 'primary'
}) {
  // Format the value
  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return (val / 1000000).toFixed(1) + 'M';
      } else if (val >= 1000) {
        return (val / 1000).toFixed(1) + 'K';
      }
      return val.toLocaleString();
    }
    return val;
  };

  // Get trend icon and color
  const getTrendInfo = () => {
    switch (trend) {
      case 'up':
        return { icon: '↗️', color: '#10b981' };
      case 'down':
        return { icon: '↘️', color: '#ef4444' };
      case 'stable':
        return { icon: '→', color: '#6b7280' };
      default:
        return null;
    }
  };

  const trendInfo = getTrendInfo();

  return (
    <div className={`stat-card stat-card--${color}`}>
      {/* Card Header */}
      <div className="stat-card__header">
        <h3 className="stat-card__title">{title}</h3>
        {icon && <div className="stat-card__icon">{icon}</div>}
      </div>

      {/* Main Value */}
      <div className="stat-card__value">
        <span className="value__number">{formatValue(value)}</span>
        {unit && <span className="value__unit">{unit}</span>}
      </div>

      {/* Trend Information */}
      {(trend || change) && (
        <div className="stat-card__trend">
          {trendInfo && (
            <span
              className="trend__icon"
              style={{ color: trendInfo.color }}
            >
              {trendInfo.icon}
            </span>
          )}
          {change && (
            <span className="trend__change">
              {typeof change === 'number' && change > 0 ? '+' : ''}{change}
              {changeLabel && ` ${changeLabel}`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}