import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

axios.defaults.withCredentials = true;

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/api/csrf-token')
      .then(() => {
        const token = Cookies.get('XSRF-TOKEN');
        console.log('📦 CSRF token:', token);
      })
      .catch(err => {
        console.error('Failed to initialize CSRF token ❌', err);
      });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    const csrfToken = Cookies.get('XSRF-TOKEN');

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': csrfToken,
            'Accept': 'application/json'
          }
        }
      );

      const { token, role } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('userRole', role); // 🔐 Αποθήκευση ρόλου

      alert('✅ Login successful!');
      setErrorMessage('');

      // 🔁 Redirect στο JobsPage
      navigate('/jobs');
    } catch (error) {
      console.error('Login error:', error);
      setErrorMessage(error.response?.data?.message || 'Invalid credentials or unexpected error');
    }
  };

  return (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontFamily: 'Arial'
  }}>
    <div style={{ width: '300px' }}>
      <h2 style={{ textAlign: 'center' }}>🔐 Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem' }}
        /><br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem' }}
        /><br /><br />
        <button type="submit" style={{ width: '100%' }}>🔓 Login</button>
      </form>

      {errorMessage && (
        <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>{errorMessage}</p>
      )}
    </div>
  </div>
);

};

export default LoginPage;



