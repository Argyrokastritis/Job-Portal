import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');
  const location = useLocation();

  // 🔐 Αν δεν υπάρχει token → redirect στο login
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 🔐 Αν υπάρχουν περιορισμένα roles και ο χρήστης δεν έχει δικαίωμα → redirect
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // ✅ Αν όλα είναι ΟΚ → εμφάνισε το περιεχόμενο
  return children;
};

export default ProtectedRoute;
