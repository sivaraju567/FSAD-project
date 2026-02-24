import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import { liveUpdates } from '../data/electionData';

export default function CitizenDashboard() {
  return (
    <DashboardLayout role="Citizen">
      <h2>Citizen Portal</h2>
      <p style={{ marginBottom: '20px' }}>Stay informed and participate securely.</p>

      <div className="panel">
        <h3>Live Election Updates</h3>
        <ul style={{ marginTop: '10px', marginLeft: '20px' }}>
          {liveUpdates.map(update => (
            <li key={update.id} style={{ marginBottom: '10px' }}>
              <strong>{update.time}</strong>: {update.message}
            </li>
          ))}
        </ul>
      </div>

      <div className="panel" style={{ backgroundColor: '#e9f5ff' }}>
        <h3>First-Time Voter Awareness</h3>
        <p style={{ marginTop: '10px' }}>Remember to bring your valid ID to the polling station. Your vote shapes the future!</p>
      </div>

      <div className="panel">
        <h3>Report an Issue</h3>
        <input type="text" placeholder="Describe the issue..." style={{ padding: '10px', width: '100%', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc' }} />
        <button>Submit Report</button>
      </div>
    </DashboardLayout>
  );
}