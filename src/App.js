import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 📄 Σελίδες
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import JobPage from './pages/JobPage';
import CompanyJobPage from './pages/CompanyJobPage';

// 🔐 Προστασία routes
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* 🏠 Αρχική σελίδα */}
        <Route path="/" element={<HomePage />} />

        {/* 🔓 Public routes */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* 🔐 Protected routes */}
        <Route path="/jobs" element={
          <ProtectedRoute allowedRoles={['APPLICANT', 'COMPANY']}>
            <JobPage />
          </ProtectedRoute>
        } />

        <Route path="/company/jobs" element={
          <ProtectedRoute allowedRoles={['COMPANY']}>
            <CompanyJobPage />
          </ProtectedRoute>
        } />

        {/* ⛔ Unauthorized access */}
        <Route path="/unauthorized" element={
          <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
            <h2>⛔ Δεν έχετε πρόσβαση σε αυτή τη σελίδα.</h2>
          </div>
        } />

        {/* 🔁 Default route → redirect στην αρχική */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
};

export default App;







