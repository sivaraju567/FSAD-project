import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/Dashboard';
import Button from '../components/Button';

export default function AdminUsers() {
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [status, setStatus] = useState('');
  const [enrolledVoters, setEnrolledVoters] = useState([]);

  useEffect(() => {
    fetch('/api/enrolled-voters')
      .then(res => res.json())
      .then(data => setEnrolledVoters(data))
      .catch(err => console.error('Error fetching enrolled voters:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/enroll-voter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, idNumber, district }),
      });
      const data = await response.json();
      if (data.success) {
        setEnrolledVoters([data.voter, ...enrolledVoters]);
        setStatus(`Voter ${name} successfully enrolled for district ${district}.`);
        setName('');
        setIdNumber('');
        setDistrict('');
      } else {
        setStatus('Failed to enroll voter.');
      }
    } catch (error) {
      setStatus('Error enrolling voter.');
    }
  };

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
          <h2>Manage Users & Enrollment</h2>
          <p className="page-intro">Administer voter registrations and manage currently enrolled voters.</p>
        </div>
      </div>

      <div className="admin-main-grid">
        <section className="panel">
          <div className="panel-header">
            <h3>Enroll New Voter</h3>
          </div>
          <form className="issue-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Enter full name" />
            </label>
            <label>
              ID Number
              <input value={idNumber} onChange={(e) => setIdNumber(e.target.value)} required placeholder="Enter ID number" />
            </label>
            <label>
              District
              <input value={district} onChange={(e) => setDistrict(e.target.value)} required placeholder="Enter district name" />
            </label>
            <Button type="submit">Enroll Voter</Button>
            {status && <p className="status-message">{status}</p>}
          </form>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Enrolled Voters Directory</h3>
          </div>
          <div className="recent-reports-table">
            <div className="table-row table-row--head">
              <span>ID</span>
              <span>Name</span>
              <span>District</span>
              <span>Citizen ID</span>
            </div>
            {enrolledVoters.map((voter) => (
              <div key={voter.id} className="table-row">
                <span>{voter.id}</span>
                <span>{voter.name}</span>
                <span>{voter.district}</span>
                <span>{voter.idNumber}</span>
              </div>
            ))}
            {enrolledVoters.length === 0 && (
              <div className="table-row"><span>No voters enrolled yet.</span></div>
            )}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
