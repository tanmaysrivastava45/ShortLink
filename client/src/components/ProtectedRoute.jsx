import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-darkBg text-gray-400">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-12 h-12 rounded-full bg-primary/20 blur-xl animate-pulse"></div>
          <Loader2 className="w-8 h-8 text-primary animate-spin relative z-10" />
        </div>
        <p className="mt-4 text-sm font-medium tracking-wide animate-pulse">
          Loading session...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
