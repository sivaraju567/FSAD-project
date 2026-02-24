import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import StatCard from '../components/StatCard';
import { electionStats } from '../data/electionData';

export default function AnalystDashboard() {
  return (
    <DashboardLayout role="Data Analyst">
      <h2>Data Analytics</h2>
      <p style={{ marginBottom: '20px' }}>Analyze turnout metrics and system reporting.</p>

      <div className="stats-grid">
        <StatCard title="Total Registered" value={electionStats.totalVoters.toLocaleString()} />
        <StatCard title="Votes Cast" value={electionStats.votesCast.toLocaleString()} />
        <StatCard title="Turnout" value={`${electionStats.turnoutPercentage}%`} />
      </div>

      <div className="panel">
        <h3>Turnout Visualization</h3>
        {/* CSS-based mock chart */}
        <div style={{ width: '100%', backgroundColor: '#eee', height: '30px', borderRadius: '15px', overflow: 'hidden', marginTop: '10px' }}>
          <div style={{ width: `${electionStats.turnoutPercentage}%`, backgroundColor: '#28a745', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem' }}>
            {electionStats.turnoutPercentage}%
          </div>
        </div>
      </div>

      <div className="panel">
        <button>Generate Full PDF Report</button>
      </div>
    </DashboardLayout>
  );
}