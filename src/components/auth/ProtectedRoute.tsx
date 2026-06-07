import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center space-y-4">
        {/* Neon cyan spinner / pulse */}
        <div className="w-12 h-12 rounded-full border-4 border-[#222222] border-t-[#00E5FF] animate-spin"></div>
        <p className="text-[#888888] font-mono text-sm tracking-wider animate-pulse">
          INITIALIZING SECURE SESSION...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
