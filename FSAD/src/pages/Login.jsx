// Login.jsx
// Authentication page component with role-based login

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Login.css'; // Import CSS for styling

/**
 * Login page component for user authentication
 * Supports multiple user roles with role-based navigation
 */
export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'Citizen'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        // Redirect to appropriate dashboard based on role
        redirectToDashboard(user.role);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  // Redirect to appropriate dashboard based on role
  const redirectToDashboard = (role) => {
    const routes = {
      'Admin': '/admin',
      'Citizen': '/citizen',
      'Election Observer': '/observer',
      'Data Analyst': '/analyst'
    };
    navigate(routes[role] || '/');
  };

  // Handle form submission
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // MOCK LOGIN: Simulate a successful login without hitting the configured backend
      // This allows the frontend prototype to work without the Java server running
      setTimeout(() => {
        const mockUser = {
          username: formData.username,
          displayName: formData.username,
          role: formData.role
        };
        
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(mockUser));

        // Redirect to appropriate dashboard
        redirectToDashboard(formData.role);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please check your connection and try again.');
      setLoading(false);
    }
  };

  // Demo credentials for testing
  const demoCredentials = {
    'Admin': { username: 'admin', password: 'admin123' },
    'Citizen': { username: 'citizen1', password: 'citizen123' },
    'Election Observer': { username: 'observer1', password: 'observer123' },
    'Data Analyst': { username: 'analyst1', password: 'analyst123' }
  };

  // Fill demo credentials
  const fillDemoCredentials = () => {
    const demo = demoCredentials[formData.role];
    if (demo) {
      setFormData(prev => ({
        ...prev,
        username: demo.username,
        password: demo.password
      }));
    }
  };

  return (
    <div className="login-page">
      <div className="login__container">
        {/* Header */}
        <div className="login__header">
          <div className="login__logo">
            <span className="logo__icon">🗳️</span>
            <span className="logo__text">ElectionGuard</span>
          </div>
          <h1 className="login__title">Welcome Back</h1>
          <p className="login__subtitle">Sign in to access your dashboard</p>
        </div>

        {/* Login Form */}
        <div className="login__card">
          <form onSubmit={handleLogin} className="login__form">
            {/* Error Message */}
            {error && (
              <div className="error-message">
                <span className="error__icon">⚠️</span>
                <span className="error__text">{error}</span>
              </div>
            )}

            {/* Role Selection */}
            <div className="form-group">
              <label htmlFor="role" className="form__label">
                Select Your Role
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="form__select"
                disabled={loading}
              >
                <option value="Citizen">👤 Citizen</option>
                <option value="Election Observer">👁️ Election Observer</option>
                <option value="Data Analyst">📊 Data Analyst</option>
                <option value="Admin">⚙️ Administrator</option>
              </select>
            </div>

            {/* Username Field */}
            <div className="form-group">
              <label htmlFor="username" className="form__label">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="form__input"
                placeholder="Enter your username"
                required
                disabled={loading}
                autoComplete="username"
              />
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password" className="form__label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form__input"
                placeholder="Enter your password"
                required
                disabled={loading}
                autoComplete="current-password"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}
              className="login__submit-btn"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="demo-section">
            <p className="demo__text">Try demo credentials:</p>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="demo__button"
              disabled={loading}
            >
              Fill {formData.role} Credentials
            </button>
          </div>

          {/* Footer Links */}
          <div className="login__footer">
            <Link to="/" className="footer__link">
              ← Back to Home
            </Link>
            <Link to="/forgot-password" className="footer__link">
              Forgot Password?
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="login__info">
          <div className="info__card">
            <h3>Need Help?</h3>
            <p>Can't access your account? Contact your system administrator or use the demo credentials above.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
