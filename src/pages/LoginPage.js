import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';

axios.defaults.withCredentials = true;

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // 📦 Kickoff για session + CSRF token
  useEffect(() => {
  axios.get('http://localhost:8080/api/csrf-token')
    .then(res => {
      const token = Cookies.get('XSRF-TOKEN');
      console.log('📦 CSRF token:', token); // 👀 ορατό στο DevTools console
    })
    .catch(err => {
      console.error('Failed to initialize CSRF token ❌', err);
    });
}, []);


  const handleLogin = async (e) => {
    e.preventDefault();

    const csrfToken = Cookies.get('XSRF-TOKEN'); // 🎯 Λήψη token από cookie

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': csrfToken,
            'Accept': 'application/json' // 👈 δηλώνει ότι περιμένεις JSON
          }
        }
      );

      const token = response.data.token;
      localStorage.setItem('token', token); // 🔐 Αποθήκευση JWT
      alert('✅ Login successful!');
      setErrorMessage('');
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage(error.response?.data?.message || 'Invalid credentials or unexpected error');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>🔐 Login</h2>
      <form onSubmit={handleLogin}>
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
        <button type="submit">🔓 Login</button>
      </form>

      {errorMessage && (
        <p style={{ color: 'red', marginTop: '1rem' }}>{errorMessage}</p>
      )}
    </div>
  );
};

export default LoginPage;


