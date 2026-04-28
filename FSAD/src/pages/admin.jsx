import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [recentIssues, setRecentIssues] = useState([]);

  useEffect(() => {
    fetch('/api/recent-issues')
      .then((res) => res.json())
      .then((data) => setRecentIssues(data))
      .catch((err) => console.error('Error fetching issues:', err));
  }, []);

  const handleReportAction = (id, status) => {
    setRecentIssues((prevReports) =>
      prevReports.map((report) => (report.id === id ? { ...report, status } : report))
    );
  };

  const pendingReports = recentIssues.filter((report) => report.status === 'Pending review').length;
  // Fall back to showing exactly the data from the screenshot if no reports are fetched yet
  const totalReports = recentIssues.length > 0 ? recentIssues.length : 2;
  const activeAreas = 4;
  const turnoutAreas = [
    { label: 'North Province', value: 65 },
    { label: 'South District', value: 42 },
    { label: 'East Coast', value: 58 },
    { label: 'West Valley', value: 71 },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f6f8', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Fake Top Navbar mimicking the image exactly */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '60px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#1a202c', display: 'flex', alignItems: 'center', gap: '5px' }}>
            ElectionGuard <span style={{ fontSize: '14px' }}>🗳️</span>
          </div>
          <div style={{ display: 'flex', gap: '20px', color: '#718096', fontSize: '14px', alignItems: 'center' }}>
            <span style={{ backgroundColor: '#f1f5f9', padding: '6px 12px', borderRadius: '4px', color: '#1a202c', fontWeight: '500' }}>Dashboard</span>
            <span style={{ cursor: 'pointer' }}>Citizen</span>
            <span style={{ cursor: 'pointer' }}>Observer</span>
            <span style={{ cursor: 'pointer' }}>Analyst</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px' }}>
          <span style={{ color: '#4a5568' }}>Welcome, Admin User (admin)</span>
          <button onClick={handleLogout} style={{ padding: '6px 16px', border: '1px solid #cbd5e0', backgroundColor: '#ffffff', borderRadius: '4px', cursor: 'pointer', color: '#4a5568', fontWeight: '500' }}>Logout</button>
        </div>
      </div>

      <div style={{ padding: '30px', maxWidth: '1400px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1a202c', marginBottom: '24px' }}>Admin Dashboard</h2>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '24px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', borderLeft: '4px solid #ef4444', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#4a5568', marginBottom: '16px' }}>Pending Reports</div>
            <div style={{ fontSize: '28px', color: '#1a202c' }}>{pendingReports}</div>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', borderLeft: '4px solid #3b82f6', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#4a5568', marginBottom: '16px' }}>Total Reports</div>
            <div style={{ fontSize: '28px', color: '#1a202c' }}>{totalReports}</div>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', borderLeft: '4px solid #10b981', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#4a5568', marginBottom: '16px' }}>Active Areas</div>
            <div style={{ fontSize: '28px', color: '#1a202c' }}>{activeAreas}</div>
          </div>
        </div>

        {/* Main Content Areas */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px' }}>
          {/* Chart */}
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a202c', marginBottom: '40px' }}>Turnout Overview</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '220px', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px' }}>
              {turnoutAreas.map((area) => (
                <div key={area.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
                  <span style={{ fontSize: '15px', color: '#4a5568', marginBottom: '8px' }}>{area.value}%</span>
                  <div style={{ width: '100%', backgroundColor: '#3b82f6', height: `${area.value * 2.2}px`, borderRadius: '4px 4px 0 0' }}></div>
                  <span style={{ fontSize: '13px', color: '#718096', marginTop: '16px', textAlign: 'center' }}>{area.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Table */}
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a202c', marginBottom: '24px' }}>Recent Reports</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{ padding: '12px 0 16px 0', color: '#4a5568', fontWeight: 'bold' }}>ID</th>
                  <th style={{ padding: '12px 0 16px 0', color: '#4a5568', fontWeight: 'bold' }}>Type</th>
                  <th style={{ padding: '12px 0 16px 0', color: '#4a5568', fontWeight: 'bold' }}>Description</th>
                  <th style={{ padding: '12px 0 16px 0', color: '#4a5568', fontWeight: 'bold' }}>Status</th>
                  <th style={{ padding: '12px 0 16px 0', color: '#4a5568', fontWeight: 'bold' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Dynamically mapped reports or exact mock ones from screenshot */}
                {recentIssues.length > 0 ? (
                  recentIssues.slice(0, 5).map(report => (
                    <tr key={report.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>{report.id}</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>{report.category}</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>{report.title}</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>{report.status}</td>
                      <td style={{ padding: '16px 0', display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleReportAction(report.id, 'Approved')} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Approve</button>
                        <button onClick={() => handleReportAction(report.id, 'Rejected')} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Reject</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                    <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>101</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Logistics</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Shortage of ballots in Station 4</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Approved</td>
                      <td style={{ padding: '16px 0', display: 'flex', gap: '8px' }}>
                        <button onClick={() => {}} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Approve</button>
                        <button onClick={() => {}} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Reject</button>
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>102</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Security</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Unauthorized personnel near gate</td>
                      <td style={{ padding: '16px 0', color: '#4a5568' }}>Approved</td>
                      <td style={{ padding: '16px 0', display: 'flex', gap: '8px' }}>
                        <button onClick={() => {}} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Approve</button>
                        <button onClick={() => {}} style={{ padding: '6px 12px', border: '1px solid #cbd5e0', background: 'transparent', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#4a5568' }}>Reject</button>
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
