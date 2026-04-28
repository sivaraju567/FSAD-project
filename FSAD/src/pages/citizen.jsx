import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { liveUpdates } from '../data/electionData';
import Button from '../components/Button';

export default function CitizenDashboard() {
  const navigate = useNavigate();

  // For logout consistency
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f6f8', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Top Navbar mirroring the Admin Dashboard exactly */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '60px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#1a202c', display: 'flex', alignItems: 'center', gap: '5px' }}>
            ElectionGuard <span style={{ fontSize: '14px' }}>🗳️</span>
          </div>
          <div style={{ display: 'flex', gap: '20px', color: '#718096', fontSize: '14px', alignItems: 'center' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/admin')}>Dashboard</span>
            <span style={{ backgroundColor: '#f1f5f9', padding: '6px 12px', borderRadius: '4px', color: '#1a202c', fontWeight: '500' }}>Citizen</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/observer')}>Observer</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/analyst')}>Analyst</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px' }}>
          <span style={{ color: '#4a5568' }}>Welcome, Citizen</span>
          <button onClick={handleLogout} style={{ padding: '6px 16px', border: '1px solid #cbd5e0', backgroundColor: '#ffffff', borderRadius: '4px', cursor: 'pointer', color: '#4a5568', fontWeight: '500' }}>Logout</button>
        </div>
      </div>

      <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1a202c', marginBottom: '8px' }}>Citizen Dashboard</h2>
        <p style={{ color: '#718096', marginBottom: '24px', fontSize: '15px' }}>View election updates, submit issue reports, and support civic engagement.</p>

        {/* Live Updates Full Width Panel */}
        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a202c', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6', display: 'inline-block' }}></span>
            Live Election Updates
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {liveUpdates.map((update, index) => (
              <div key={update.id} style={{ display: 'flex', gap: '16px', paddingBottom: index !== liveUpdates.length - 1 ? '16px' : '0', borderBottom: index !== liveUpdates.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                <div style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '14px', minWidth: '70px' }}>{update.time}</div>
                <div style={{ color: '#4a5568', fontSize: '15px' }}>{update.message}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Panels Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Awareness Panel */}
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', borderLeft: '4px solid #10b981', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a202c', marginBottom: '12px' }}>First-Time Voter Awareness</h3>
            <p style={{ color: '#4a5568', fontSize: '15px', lineHeight: '1.5' }}>Remember to bring your valid ID to the polling station. Your vote inherently shapes the future and integrity of your community.</p>
          </div>

          {/* Report Issue Panel */}
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', borderLeft: '4px solid #ef4444', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a202c', marginBottom: '8px' }}>Need to report an issue?</h3>
              <p style={{ color: '#4a5568', fontSize: '15px', marginBottom: '20px' }}>Fast access to the report page directly helps keep election oversight completely transparent and safe.</p>
            </div>
            <button 
              onClick={() => navigate('/report-issue')}
              style={{ backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: '500', cursor: 'pointer', fontSize: '14px' }}
            >
              Open Report Page &rarr;
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
