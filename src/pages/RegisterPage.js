import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import CsrfDebugPanel from './CsrfDebugPanel';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [errorMessage, setErrorMessage] = useState('');

  // 🧪 CSRF kickoff (με session binding!)
  useEffect(() => {
    axios.get('http://localhost:8080/api/csrf-token', { withCredentials: true })
      .then(() => {
        const csrf = Cookies.get('XSRF-TOKEN');
        console.log('✅ CSRF token from cookie:', csrf);
      })
      .catch(err => {
        console.error('❌ CSRF init error:', err);
      });
  }, []);

  const handleRegister = async (e) => {
  e.preventDefault();

  // 🎯 Εξαναγκάζουμε νέο CSRF token + session binding
  await axios.get('http://localhost:8080/api/csrf-token', { withCredentials: true });

  const csrfToken = Cookies.get('XSRF-TOKEN');

  try {
    const response = await axios.post(
      'http://localhost:8080/api/auth/register',
      { email, password, role },
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN': csrfToken,
          'Accept': 'application/json'
        }
      }
    );

    alert('🎉 Registration successful!');
    setEmail('');
    setPassword('');
    setRole('USER');
    setErrorMessage('');
  } catch (error) {
    console.error('Registration error:', error);
    setErrorMessage(error.response?.data?.message || 'Registration failed. Please check server logs.');
  }
};

return (
  <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
    <h2>🔐 Register</h2>
    <form onSubmit={handleRegister}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      /><br /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      /><br /><br />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      /><br /><br />
      <button type="submit">✅ Register</button>
    </form>

    {errorMessage && (
      <p style={{ color: 'red', marginTop: '1rem' }}>{errorMessage}</p>
    )}

    {/* 👇 Debug panel εμφανίζεται κάτω από το form */}
    <CsrfDebugPanel />
  </div>
);
};

export default RegisterPage;
