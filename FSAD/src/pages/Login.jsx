import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { users } from '../data/users';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Citizen');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === username && u.password === password && u.role === role);
    
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      if (role === 'Admin') navigate('/admin');
      if (role === 'Citizen') navigate('/citizen');
      if (role === 'Election Observer') navigate('/observer');
      if (role === 'Data Analyst') navigate('/analyst');
    } else {
      setError('Invalid credentials or role mismatch.');
    }
  };

  return (
    <div className="login-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minHeight: '100vh', backgroundColor: '#e9ecef' }}>
      <div className="login-card" style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '1rem', textAlign: 'center', color: '#1a252f' }}>System Login</h2>
        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <div className="form-group" style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', marginTop: '5px', fontSize: '1rem' }}>
              <option value="Admin">Admin</option>
              <option value="Citizen">Citizen</option>
              <option value="Election Observer">Election Observer</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', marginTop: '5px', fontSize: '1rem' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', marginTop: '5px', fontSize: '1rem' }} />
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px 15px', border: 'none', borderRadius: '5px', backgroundColor: '#0056b3', color: 'white', fontWeight: 'bold', cursor: 'pointer', transition: 'background 0.3s' }}>Login</button>
        </form>
      </div>
    </div>
  );
}