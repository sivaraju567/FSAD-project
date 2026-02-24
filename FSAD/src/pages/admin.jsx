import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import StatCard from '../components/StatCard';
import { electionStats } from '../data/electionData';

export default function AdminDashboard() {
  return (
    <DashboardLayout role="Admin">
      <h2>Admin Overview</h2>
      <p style={{ marginBottom: '20px' }}>Manage system health and oversee platform security.</p>
      
      <div className="stats-grid">
        <StatCard title="Total System Users" value="1,245" />
        <StatCard title="Active Polling Stations" value={electionStats.activePollingStations} />
        <StatCard title="Reported Issues" value={electionStats.reportedIssues} />
      </div>

      <div className="panel">
        <h3>Platform Security Status</h3>
        <p style={{ color: 'green', marginTop: '10px' }}>✅ All systems operational. No breaches detected.</p>
      </div>
      
      <div className="panel">
        <h3>User Management (Mock)</h3>
        <button style={{ marginRight: '10px' }}>+ Add User</button>
        <button style={{ backgroundColor: '#6c757d' }}>View Activity Logs</button>
      </div>
    </DashboardLayout>
  );
}