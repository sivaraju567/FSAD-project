import React from 'react';
import DashboardLayout from '../layouts/Dashboard';

export default function ObserverDashboard() {
  return (
    <DashboardLayout role="Election Observer">
      <h2>Observer Dashboard</h2>
      <p style={{ marginBottom: '20px' }}>Monitor voting activities and assess fairness.</p>

      <div className="panel">
        <h3>Fairness Assessment Checklist</h3>
        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label><input type="checkbox" /> Ballot boxes secured and sealed</label>
          <label><input type="checkbox" /> No unauthorized campaign materials within 100m</label>
          <label><input type="checkbox" /> Voters experiencing no intimidation</label>
        </div>
      </div>

      <div className="panel">
        <h3>Log Anomaly</h3>
        <textarea placeholder="Provide details of any irregularities observed..." style={{ width: '100%', height: '80px', padding: '10px', margin: '10px 0' }}></textarea>
        <button style={{ backgroundColor: '#ffc107', color: '#000' }}>Flag Anomaly</button>
      </div>
    </DashboardLayout>
  );
}