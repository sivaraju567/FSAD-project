import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/admin';
import CitizenDashboard from './pages/citizen';
import ObserverDashboard from './pages/observer';
import AnalystDashboard from './pages/analyst';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/global.css';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route path="/admin" element={
            <ProtectedRoute allowedRole="Admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/citizen" element={
            <ProtectedRoute allowedRole="Citizen">
              <CitizenDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/observer" element={
            <ProtectedRoute allowedRole="Election Observer">
              <ObserverDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/analyst" element={
            <ProtectedRoute allowedRole="Data Analyst">
              <AnalystDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </>
  );
}

export default App;