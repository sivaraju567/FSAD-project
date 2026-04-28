import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import ReportIssue from './pages/ReportIssue.jsx';
import CitizenDashboard from './pages/citizen.jsx';
import AdminDashboard from './pages/admin.jsx';
import AnalystDashboard from './pages/analyst.jsx';
import ObserverDashboard from './pages/observer.jsx';
import DiscussionForum from './pages/DiscussionForum.jsx';
import ReportsAnalytics from './pages/ReportsAnalytics.jsx';
import MonitorStations from './pages/MonitorStations.jsx';
import EnrollVoter from './pages/EnrollVoter.jsx';
import AdminUsers from './pages/AdminUsers.jsx';
import AdminIssues from './pages/AdminIssues.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/citizen" element={<CitizenDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/issues" element={<AdminIssues />} />
        <Route path="/analyst" element={<AnalystDashboard />} />
        <Route path="/observer" element={<ObserverDashboard />} />
        <Route path="/observer/stations" element={<MonitorStations />} />
        <Route path="/forum" element={<DiscussionForum />} />
        <Route path="/reports" element={<ReportsAnalytics />} />
        <Route path="/enroll-voter" element={<EnrollVoter />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
