// ProtectedRoute.jsx
// Route protection component that checks user authentication and role-based access

import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute component for securing routes based on user authentication and roles
 * @param {Object} props - Component props
 * @param {string} props.allowedRole - Single allowed role (deprecated, use allowedRoles)
 * @param {string[]} props.allowedRoles - Array of allowed roles for this route
 * @param {ReactNode} props.children - Child components to render if access is granted
 * @param {string} props.redirectTo - Path to redirect to if access is denied (default: '/login')
 */
export default function ProtectedRoute({
  allowedRole,
  allowedRoles,
  children,
  redirectTo = '/login'
}) {
  // Get user data from localStorage
  const storedUser = localStorage.getItem('user');

  // Redirect to login if no user data found
  if (!storedUser) {
    console.log('No user data found, redirecting to login');
    return <Navigate to={redirectTo} replace />;
  }

  // Parse user data
  let user;
  try {
    user = JSON.parse(storedUser);
  } catch (error) {
    console.error('Error parsing user data:', error);
    // Clear corrupted data and redirect
    localStorage.removeItem('user');
    return <Navigate to={redirectTo} replace />;
  }

  // Validate user object structure
  if (!user || !user.role) {
    console.log('Invalid user data structure, redirecting to login');
    localStorage.removeItem('user');
    return <Navigate to={redirectTo} replace />;
  }

  // Determine allowed roles (support both allowedRole and allowedRoles for backward compatibility)
  const allowedList = Array.isArray(allowedRoles)
    ? allowedRoles
    : allowedRole
    ? [allowedRole]
    : [];

  // Check if user's role is in the allowed list
  if (!allowedList.includes(user.role)) {
    console.log(`Access denied for role: ${user.role}. Allowed roles: ${allowedList.join(', ')}`);
    return <Navigate to={redirectTo} replace />;
  }

  // Access granted, render children
  return children;
}
