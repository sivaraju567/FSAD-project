import React, { useState } from 'react';
import DashboardLayout from '../layouts/Dashboard';
import { electionStats, analyticsCards } from '../data/electionData';
import StatCard from '../components/StatCard';

export default function ReportsAnalytics() {
  const [activeMetric, setActiveMetric] = useState('Turnout');

  const menuItems = [
    { label: 'Overview', path: '/analyst' },
    { label: 'Reports', path: '/reports' },
    { label: 'Discussion Forum', path: '/forum' },
    { label: 'Report Issue', path: '/report-issue' },
  ];

  return (
    <DashboardLayout role="Data Analyst" menuItems={menuItems}>
      <h2>Reports & Analytics</h2>
      <p className="page-intro">Explore election health metrics and review transparency reports.</p>
      <div className="stats-grid">
        <StatCard title="Registered Voters" value={electionStats.totalVoters.toLocaleString()} />
        <StatCard title="Votes Cast" value={electionStats.votesCast.toLocaleString()} />
        <StatCard title="Election Coverage" value="92%" />
      </div>

      <div className="panel analytics-panel">
        <div className="metric-toggle">
          {['Turnout', 'Issues', 'Security'].map((metric) => (
            <button
              key={metric}
              type="button"
              className={activeMetric === metric ? 'metric-pill active' : 'metric-pill'}
              onClick={() => setActiveMetric(metric)}
            >
              {metric}
            </button>
          ))}
        </div>

        <div className="chart-grid">
          {analyticsCards.map((card) => (
            <div key={card.label} className="chart-card">
              <h4>{card.label}</h4>
              <div className="chart-bar" style={{ width: `${card.value}%` }}>
                <span>{card.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel report-summary">
        <h3>Transparency Snapshot</h3>
        <ul>
          <li>Real-time election monitoring active in 36 districts</li>
          <li>12 integrity alerts reviewed by election observers</li>
          <li>Data analysis reports generated for voter turnout patterns</li>
        </ul>
      </div>
    </DashboardLayout>
  );
}
