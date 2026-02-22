import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requireRole = null }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!user.id) {
    return <Navigate to="/login" replace />;
  }

  if (requireRole && user.role !== requireRole && user.role !== 'ADMIN') {
    return <Navigate to="/browse" replace />;
  }

  return children;
};

export default ProtectedRoute;
