import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { LoginPage } from './components/auth/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { ListPage } from './pages/ListPage';
import { Toaster } from './components/ui/toaster';

const App: React.FC = () => {
  return (
    React.createElement(
      AuthProvider,
      null,
      React.createElement(
        BrowserRouter,
        null,
        React.createElement(
          Routes,
          null,
          // Public Authentication path
          React.createElement(Route, { path: "/login", element: React.createElement(LoginPage, null) }),
          
          // Protected User Vault paths
          React.createElement(
            Route,
            {
              path: "/",
              element: React.createElement(ProtectedRoute, null, React.createElement(Dashboard, null))
            }
          ),
          React.createElement(
            Route,
            {
              path: "/list/:listId",
              element: React.createElement(ProtectedRoute, null, React.createElement(ListPage, null))
            }
          ),
          
          // Catch-all Redirect to Dashboard
          React.createElement(Route, { path: "*", element: React.createElement(Navigate, { to: "/", replace: true }) })
        )
      ),
      React.createElement(Toaster, null)
    )
  );
};

export default App;
