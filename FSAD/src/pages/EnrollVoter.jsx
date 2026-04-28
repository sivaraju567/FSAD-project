import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/Dashboard';
import Button from '../components/Button';

export default function EnrollVoter() {
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [status, setStatus] = useState('');
  const [enrolledVoters, setEnrolledVoters] = useState([]);
  const navigate = useNavigate();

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
        setStatus(`Voter ${name} has been successfully enrolled for district ${district}.`);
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

  return (
    <DashboardLayout role="Citizen" menuItems={[
      { label: 'Home', path: '/' },
      { label: 'Enroll Voter', path: '/enroll-voter' },
      { label: 'Report Issue', path: '/report-issue' },
    ]}>
      <h2>Enroll Voters</h2>
      <p className="page-intro">Register a new voter and help expand civic participation.</p>

      <div className="panel split-panel">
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
          <Button type="submit">Enroll voter</Button>
          {status && <p className="status-message">{status}</p>}
        </form>

        <div className="panel">
          <h3>Enrollment Guidance</h3>
          <p>Confirm the voter has a valid ID and is eligible in their district before enrollment.</p>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Sign in for admin tools
          </Button>
        </div>
      </div>

      <div className="panel">
        <h3>Recently Enrolled Voters</h3>
        <ul className="voter-list">
          {enrolledVoters.slice(0, 5).map((voter) => (
            <li key={voter.id}>
              <strong>{voter.name}</strong> - {voter.district} (ID: {voter.idNumber})
            </li>
          ))}
        </ul>
      </div>
    </DashboardLayout>
  );
}
