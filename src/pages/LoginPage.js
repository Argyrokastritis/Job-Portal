import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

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

      const { token, role } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', role.toUpperCase());

      alert('✅ Login successful!');
      setErrorMessage('');

      if (role.toUpperCase() === 'COMPANY') {
        navigate('/company/jobs');
      } else if (role.toUpperCase() === 'APPLICANT') {
        navigate('/jobs');
      } else {
        navigate('/unauthorized');
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Invalid credentials or unexpected error');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="login-container">
        <h2>Σύνδεση</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Κωδικός"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Είσοδος</button>
        </form>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default LoginPage;






