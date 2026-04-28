// Home.jsx
// Landing page component with hero section, features, and live updates

import React from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar role="" />
      <div style={{ padding: '2rem', backgroundColor: '#f0f0f0', minHeight: 'calc(100vh - 70px)' }}>
        <h1>Welcome to the Election Monitoring System</h1>
        <p>This is the home page of your project.</p>
        <div style={{ marginTop: '2rem' }}>
          <Button variant="primary" size="large" onClick={() => navigate('/analyst')} style={{ marginRight: '1rem' }}>
            Go to Analyst Dashboard
          </Button>
          <Button variant="secondary" size="large" onClick={() => navigate('/login')}>
            Login
          </Button>
        </div>
      </div>
    </div>
  );
}
