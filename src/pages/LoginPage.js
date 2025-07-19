import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );

      console.log('📦 Full login response:', response.data); // 👈 προσθέτεις εδώ
      const { token, role } = response.data;


      localStorage.setItem('token', token);
      localStorage.setItem('userRole', role.toUpperCase()); // ✨ τυποποίηση για consistency

      alert('✅ Login successful!');
      setErrorMessage('');

      // 🔁 Redirect based on role
      if (role.toUpperCase() === 'COMPANY') {
        navigate('/company/jobs');
      } else if (role.toUpperCase() === 'APPLICANT') {
        navigate('/jobs');
      } else {
        navigate('/unauthorized');
      }
    } catch (error) {
      console.error('❌ Login error:', error);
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
      <div style={{
        width: '350px',
        padding: '2rem',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        background: '#f9f9f9'
      }}>
        <h2 style={{ textAlign: 'center' }}>🔐 Σύνδεση</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
          />
          <input
            type="password"
            placeholder="Κωδικός"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
          />
          <button type="submit" style={{ width: '100%', padding: '0.5rem' }}>
            🔓 Είσοδος
          </button>
        </form>

        {errorMessage && (
          <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>{errorMessage}</p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;





