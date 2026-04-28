import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import Button from '../components/Button';

export default function ObserverDashboard() {
  const menuItems = [
    { label: 'Observer Home', path: '/observer' },
    { label: 'Monitor Stations', path: '/observer/stations' },
    { label: 'Report Issue', path: '/report-issue' },
    { label: 'Discussion Forum', path: '/forum' },
  ];

  return (
    <DashboardLayout role="Election Observer" menuItems={menuItems}>
      <h2>Observer Dashboard</h2>
      <p className="page-intro">Monitor polling activities, log anomalies, and support fair elections.</p>

      <div className="panel">
        <h3>Fairness Assessment Checklist</h3>
        <div className="checklist">
          <label><input type="checkbox" /> Ballot boxes secured and sealed</label>
          <label><input type="checkbox" /> No unauthorized campaign materials within 100m</label>
          <label><input type="checkbox" /> Voters experiencing no intimidation</label>
        </div>
      </div>

      <div className="panel anomaly-panel">
        <h3>Log Anomaly</h3>
        <textarea placeholder="Provide details of any irregularities observed..." />
        <Button variant="secondary">Flag anomaly</Button>
      </div>
    </DashboardLayout>
  );
}
