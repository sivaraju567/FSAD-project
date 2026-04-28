import React, { useEffect, useState } from 'react';
import DashboardLayout from '../layouts/Dashboard';

export default function AdminIssues() {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/recent-issues')
      .then((res) => res.json())
      .then((data) => setIssues(data))
      .catch((err) => console.error('Error fetching issues:', err));
  }, []);

  const handleReportAction = (id, status) => {
    setIssues((prevReports) =>
      prevReports.map((report) => (report.id === id ? { ...report, status } : report))
    );
  };

  const filteredIssues = filter === 'All' ? issues : issues.filter(issue => issue.status === filter);

  const menuItems = [
    { label: 'Overview', path: '/admin' },
    { label: 'Manage Users', path: '/admin/users' },
    { label: 'User Feedback', path: '/admin/issues' },
    { label: 'Reports', path: '/reports' },
    { label: 'Discussion Forum', path: '/forum' },
  ];

  return (
    <DashboardLayout role="Admin" menuItems={menuItems}>
      <div className="admin-header-row">
        <div>
          <h2>User Feedback & Issues</h2>
          <p className="page-intro">Review and manage all issues and feedback reported by users.</p>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>All Reported Issues</h3>
          <div>
            <span style={{ marginRight: '10px' }}>Filter by Status:</span>
            <select style={{ padding: '0.4rem', borderRadius: '4px', border: '1px solid #ccc' }} value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All</option>
              <option value="Pending review">Pending review</option>
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Under review">Under review</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
        <div className="recent-reports-table">
          <div className="table-row table-row--head">
            <span>ID</span>
            <span>Category</span>
            <span>Title</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {filteredIssues.map((report) => (
            <div key={report.id} className="table-row">
              <span>{report.id}</span>
              <span>{report.category}</span>
              <span>{report.title}</span>
              <span>{report.status}</span>
              <span className="table-actions">
                <button type="button" onClick={() => handleReportAction(report.id, 'Investigating')} style={{ marginRight: '5px' }}>
                  Investigate
                </button>
                <button type="button" onClick={() => handleReportAction(report.id, 'Resolved')}>
                  Resolve
                </button>
              </span>
            </div>
          ))}
          {filteredIssues.length === 0 && (
            <div className="table-row"><span>No issues found.</span></div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
