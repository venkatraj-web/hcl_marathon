import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { PublicHeader } from './components/PublicHeader';
import { PublicFooter } from './components/PublicFooter';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { PatientDashboard } from './pages/PatientDashboard';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { PublicPortal } from './pages/PublicPortal';
import { Profile } from './pages/Profile';
import { HealthTopics } from './pages/HealthTopics';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { ArticleDetail } from './pages/ArticleDetail';
import { UserRole } from './types';
import { useAppSelector, useAppDispatch } from './store/hooks';
import { logout } from './store/slices/authSlice';

// Authenticated Layout Component
const DashboardLayout = () => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState('dashboard');

  // Protect route
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/'); // Redirect to home after logout
  };

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar 
        role={user.role} 
        activePage={activePage} 
        onNavigate={(page) => setActivePage(page)} 
        onLogout={handleLogout} 
      />
      <main className="flex-1 ml-64 p-4">
        {user.role === UserRole.PATIENT && (
          <>
            {activePage === 'dashboard' && <PatientDashboard />}
            {activePage === 'profile' && <Profile user={user} />}
            {activePage === 'goals' && <PatientDashboard />} {/* Reuse dashboard for now */}
            {activePage === 'messages' && <div className="p-8 text-gray-500 bg-white rounded-xl shadow-sm">Messages feature coming soon.</div>}
          </>
        )}
        {user.role === UserRole.PROVIDER && (
          <>
            {activePage === 'dashboard' && <ProviderDashboard />}
            {activePage === 'patients' && <ProviderDashboard />}
            {activePage === 'messages' && <div className="p-8 text-gray-500 bg-white rounded-xl shadow-sm">Messages feature coming soon.</div>}
          </>
        )}
      </main>
    </div>
  );
};

// Public Layout Wrapper
const PublicLayout: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <div className="flex flex-col min-h-screen font-sans">
    <PublicHeader />
    {children}
    <PublicFooter />
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes - Accessible by everyone */}
        <Route path="/" element={<PublicLayout><PublicPortal /></PublicLayout>} />
        <Route path="/topics" element={<PublicLayout><HealthTopics /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/article/:id" element={<PublicLayout><ArticleDetail /></PublicLayout>} />
        
        {/* Auth Pages - Redirect to dashboard if already logged in could be added here, but keeping simple */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Dashboard Route */}
        <Route path="/dashboard/*" element={<DashboardLayout />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;