
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Studies from './pages/Studies';
import Bible from './pages/Bible';
import Reports from './pages/Reports';
import CellMap from './pages/CellMap';
import Dynamics from './pages/Dynamics';
import Login from './pages/Login';
import AdminReports from './pages/AdminReports';
import AdminUsers from './pages/AdminUsers';

const ProtectedRoutes = () => {
  const { user } = useAuth();
  
  if (!user) return <Login />;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/studies" element={<Studies />} />
        <Route path="/bible" element={<Bible />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/map" element={<CellMap />} />
        <Route path="/dynamics" element={<Dynamics />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <ProtectedRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
