import React from 'react';
import DashboardLayout from '../layouts/Dashboard';
import { pollingStations } from '../data/electionData';

export default function MonitorStations() {
  const menuItems = [
    { label: 'Observer Home', path: '/observer' },
    { label: 'Monitor Stations', path: '/observer/stations' },
    { label: 'Report Issue', path: '/report-issue' },
    { label: 'Discussion Forum', path: '/forum' },
  ];

  return (
    <DashboardLayout role="Election Observer" menuItems={menuItems}>
      <div className="admin-header-row">
        <div>
          <h2>Monitor Polling Stations</h2>
          <p className="page-intro">View live data from all polling stations under your jurisdiction.</p>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header" style={{ marginBottom: '1rem' }}>
          <h3>Polling Stations Coverage</h3>
        </div>
        <div className="recent-reports-table">
          <div className="table-row table-row--head">
            <span>ID</span>
            <span>Name</span>
            <span>Location</span>
            <span>Voters</span>
            <span>Status</span>
          </div>
          {pollingStations.map((station) => (
            <div key={station.id} className="table-row">
              <span>{station.id}</span>
              <span>{station.name}</span>
              <span>{station.location}</span>
              <span>{station.voters.toLocaleString()}</span>
              <span>{station.status}</span>
            </div>
          ))}
          {pollingStations.length === 0 && (
            <div className="table-row">
              <span>No polling stations assigned.</span>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
