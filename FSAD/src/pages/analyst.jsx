import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import StatCard from '../components/StatCard';
import { electionStats, analyticsCards } from '../data/electionData';

export default function AnalystDashboard() {
  const menuItems = [
    { label: 'Analytics', path: '/analyst' },
    { label: 'Reports', path: '/reports' },
    { label: 'Discussion Forum', path: '/forum' },
    { label: 'Report Issue', path: '/report-issue' },
  ];

  return (
    <DashboardLayout role="Data Analyst" menuItems={menuItems}>
      <h2>Data Analytics</h2>
      <p className="page-intro">View real-time dashboards for turnout, issue reporting, and transparency.</p>

      <div className="stats-grid">
        <StatCard title="Total Registered" value={electionStats.totalVoters.toLocaleString()} />
        <StatCard title="Votes Cast" value={electionStats.votesCast.toLocaleString()} />
        <StatCard title="Turnout" value={`${electionStats.turnoutPercentage}%`} />
      </div>

      <div className="panel">
        <h3>Turnout Visualization</h3>
        <div className="chart-bar" style={{ width: `${electionStats.turnoutPercentage}%` }}>
          <span>{electionStats.turnoutPercentage}% turnout recorded</span>
        </div>
      </div>

      <div className="panel report-summary">
        <h3>Key Results</h3>
        <ul>
          {analyticsCards.map((item) => (
            <li key={item.label}>{item.label}: {item.value}%</li>
          ))}
        </ul>
      </div>
    </DashboardLayout>
  );
}
