import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';

import HomePage from '../pages/HomePage';
import LoginPage from '../pages/Login';
import RegisterPage from '../pages/Register';
import SuggestMoviePage from '../pages/SuggestMovie';
import AdminDashboardPage from '../pages/AdminDashboard';
import MovieDetailPage from '../pages/MovieDetail';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && (!user || user.role !== 1)) {
    return <Navigate to="/" replace />; // Redirect non-admin users from admin routes
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/movie/:movieId" element={<MovieDetailPage />} />

      <Route
        path="/suggest"
        element={
          <ProtectedRoute>
            <SuggestMoviePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
