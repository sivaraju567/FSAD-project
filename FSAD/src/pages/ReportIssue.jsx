import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/Dashboard';
import Button from '../components/Button';

export default function ReportIssue() {
  const [categories, setCategories] = useState([]);
  const [issues, setIssues] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Voting Access');
  const [details, setDetails] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    fetch('/api/issue-categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Error fetching categories:', err));

    fetch('/api/recent-issues')
      .then(res => res.json())
      .then(data => setIssues(data))
      .catch(err => console.error('Error fetching issues:', err));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('/api/report-issue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, category, details }),
      });
      const data = await response.json();
      if (data.success) {
        setIssues([data.issue, ...issues]);
        setTitle('');
        setDetails('');
        setStatusMessage('Your issue has been submitted successfully.');
      } else {
        setStatusMessage('Failed to submit issue.');
      }
    } catch (err) {
      setStatusMessage('Error submitting issue.');
    }

    setTimeout(() => {
      setStatusMessage('');
    }, 3000);
  };

  const storedUser = localStorage.getItem('user');
  let role = 'Citizen';
  if (storedUser) {
    try {
      role = JSON.parse(storedUser).role;
    } catch(e) {}
  }

  let dashboardPath = '/citizen';
  if (role === 'Admin') dashboardPath = '/admin';
  else if (role === 'Data Analyst') dashboardPath = '/analyst';
  else if (role === 'Election Observer') dashboardPath = '/observer';

  const menuItems = [
    { label: 'Dashboard', path: dashboardPath },
    { label: 'Report Issue', path: '/report-issue' },
    { label: 'Discussion Forum', path: '/forum' },
    { label: 'Reports', path: '/reports' },
  ];

  return (
    <DashboardLayout role={role} menuItems={menuItems}>
      <h2>Report an Election Issue</h2>
      <p className="page-intro">Use this page to share irregularities, supply concerns, or voting access challenges.</p>

      <div className="panel split-panel">
        <form className="issue-form" onSubmit={handleSubmit}>
          <label>
            Issue title
            <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g. Missing polling materials" />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Details
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} required placeholder="Describe what you observed..." />
          </label>
          <Button type="submit">Submit issue</Button>
          {statusMessage && <p className="status-message">{statusMessage}</p>}
        </form>

        <div className="panel issue-list-panel">
          <h3>Recent reports</h3>
          <ul>
            {issues.map((issue) => (
              <li key={issue.id}>
                <strong>{issue.title}</strong>
                <span>{issue.category}</span>
                <p>{issue.status} • {issue.time}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
