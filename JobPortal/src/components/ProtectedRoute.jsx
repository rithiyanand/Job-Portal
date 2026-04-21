import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check if token exists in localStorage
  const token = localStorage.getItem('token');

  if (!token) {
    // No token? Redirect to login page
    return <Navigate to="/login" replace />;
  }

  // Token exists? Render the component (children)
  return children;
};

export default ProtectedRoute;