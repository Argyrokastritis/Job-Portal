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

    // 👇 Πάρε όλα τα πεδία από το response
    const { token, role, username } = response.data;

    // 👇 Αποθήκευσε και το username
    localStorage.setItem('token', token);
    localStorage.setItem('userRole', role.toUpperCase());
    localStorage.setItem('username', username);

    console.log("🔑 Login response:", response.data); // 👈 Debug log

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
    setErrorMessage(error.response?.data?.message || '❌ Λάθος στοιχεία ή απρόσμενο σφάλμα.');
  }
};


  return (
    <div className="page-wrapper">
      <div className="login-container">
        <h2> Σύνδεση Χρήστη</h2>
        <form onSubmit={handleLogin}>
          <label htmlFor="email"> Email:</label>
          <input
            id="email"
            type="email"
            placeholder="π.χ. user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password"> Κωδικός:</label>
          <input
            id="password"
            type="password"
            placeholder="Εισάγετε τον κωδικό σας"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit"> Είσοδος</button>
        </form>

        {errorMessage && <p className="error-message">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default LoginPage;

