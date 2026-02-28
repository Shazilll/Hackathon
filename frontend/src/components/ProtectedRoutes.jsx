import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * @param {Array} allowedRoles - List of roles permitted to view this route (e.g., ['Admin'])
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // 1. Check if the user is authenticated
  if (!user) {
    // Redirect to login if not authenticated, saving the current location for post-login redirect
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check if the user's role is authorized for this specific route
  // This fulfills the "Role-Based Access Control" requirement [cite: 59, 83]
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If the user's role isn't allowed (e.g., a Patient trying to access Admin analytics),
    // redirect them to a safe page or the login
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. If authenticated and authorized, render the child component (the dashboard)
  return children;
};

export default ProtectedRoute;