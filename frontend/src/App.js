import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BetterReportsDashboardPage from './pages/BetterReports/DashboardPage';
import ProfileDashboardPage from './pages/ProfileDashboardPage';
import SalesPage from './pages/SalesPage';
import ProductPage from './pages/ProductPage';
import AIPage from './pages/AIPage';
import AddEditProfilePage from './pages/AddEditProfilePage';   // Import AddEditProfilePage
import AccountSettingPage from './pages/AccountSettingPage'; // Import AccountSettingPage
import PrivacyPage from './pages/PrivacyPage';         // Import PrivacyPage
import LogoutPage from './pages/LogoutPage';             // Import LogoutPage

// ProtectedRoute component to guard routes
const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('token'); // Check for token

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login'); // Redirect to login if not authenticated
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated ? children : null; // Render children if authenticated, otherwise nothing (will redirect)
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/better-reports"
        element={
          <ProtectedRoute>
            <BetterReportsDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile-dashboard"
        element={
          <ProtectedRoute>
            <ProfileDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/sales"
        element={
          <ProtectedRoute>
            <SalesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/product"
        element={
          <ProtectedRoute>
            <ProductPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ai"
        element={
          <ProtectedRoute>
            <AIPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <ProtectedRoute>
            <AddEditProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/settings"
        element={
          <ProtectedRoute>
            <AccountSettingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/privacy"
        element={
          <ProtectedRoute>
            <PrivacyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/logout"
        element={<LogoutPage />} // Logout page does not need to be protected
      />
      {/* Add other protected routes here if any */}
    </Routes>
  );
}

export default App;

