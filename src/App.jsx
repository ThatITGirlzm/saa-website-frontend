// src/App.jsx
import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Auth
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage      from './components/auth/LoginPage';
import RegisterPage   from './components/auth/RegisterPage';

// Public pages
import HomePage       from './components/pages/HomePage';
import AboutPage      from './components/pages/AboutPage';
import OurWorkPage    from './components/pages/OurWorkPage';
import MembersPage    from './components/pages/MembersPage';
import NewsPage       from './components/pages/NewsPage';
import NewsDetailPage from './components/pages/NewsDetailPage';
import ResourcesPage  from './components/pages/ResourcesPage';
import ContactPage    from './components/pages/ContactPage';
import NotFoundPage   from './components/pages/NotFoundPage';
import UnauthorizedPage from './components/pages/UnauthorizedPage';

// Member portal pages
import DashboardPage  from './components/pages/DashboardPage';
import ProfilePage    from './components/pages/ProfilePage';

// Admin pages
import AdminPage      from './components/pages/AdminPage';

// ── Auth-expired global listener ────────────────────────────
const AuthExpiredListener = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const handler = () => navigate('/login', { state: { expired: true } });
    window.addEventListener('auth:expired', handler);
    return () => window.removeEventListener('auth:expired', handler);
  }, [navigate]);
  return null;
};

// ── Layout wrapper for public pages ─────────────────────────
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main className="page-content">
      {children}
    </main>
    <Footer />
  </>
);

const App = () => (
  <AuthProvider>
    <AuthExpiredListener />
    <Routes>
      {/* ── Auth routes (no nav/footer) ── */}
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ── Public routes ── */}
      <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
      <Route path="/about"      element={<PublicLayout><AboutPage /></PublicLayout>} />
      <Route path="/our-work"   element={<PublicLayout><OurWorkPage /></PublicLayout>} />
      <Route path="/members"    element={<PublicLayout><MembersPage /></PublicLayout>} />
      <Route path="/news"       element={<PublicLayout><NewsPage /></PublicLayout>} />
      <Route path="/news/:slug" element={<PublicLayout><NewsDetailPage /></PublicLayout>} />
      <Route path="/resources"  element={<PublicLayout><ResourcesPage /></PublicLayout>} />
      <Route path="/contact"    element={<PublicLayout><ContactPage /></PublicLayout>} />

      {/* ── Protected: member+ ── */}
      <Route path="/dashboard" element={
        <ProtectedRoute member>
          <PublicLayout><DashboardPage /></PublicLayout>
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute member>
          <PublicLayout><ProfilePage /></PublicLayout>
        </ProtectedRoute>
      } />

      {/* ── Protected: admin+ ── */}
      <Route path="/admin/*" element={
        <ProtectedRoute roles={['admin','super_admin']}>
          <AdminPage />
        </ProtectedRoute>
      } />

      {/* ── Utility routes ── */}
      <Route path="/unauthorized" element={<PublicLayout><UnauthorizedPage /></PublicLayout>} />
      <Route path="/404"          element={<PublicLayout><NotFoundPage /></PublicLayout>} />
      <Route path="*"             element={<Navigate to="/404" replace />} />
    </Routes>
  </AuthProvider>
);

export default App;
