import React, { useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import CsrfDebugPanel from './CsrfDebugPanel';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('APPLICANT'); // Προεπιλογή: υποψήφιος
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    let csrfToken = '';

    try {
      await axios.get('http://localhost:8080/api/csrf-token', { withCredentials: true });
      csrfToken = Cookies.get('XSRF-TOKEN');
    } catch (error) {
      console.error('❌ CSRF token fetch failed:', error);
      setErrorMessage('⛔ CSRF block: Το token δεν έγινε αποδεκτό.');
      return;
    }

    try {
      await axios.post(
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

      alert('🎉 Ο χρήστης δημιουργήθηκε με επιτυχία!');
      setEmail('');
      setPassword('');
      setRole('APPLICANT');
      setErrorMessage('');
    } catch (error) {
      console.error('Registration error:', error);
      setErrorMessage('❌ Ο χρήστης υπάρχει ήδη. Κάνε login.');

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>🔐 Εγγραφή Χρήστη</h2>
      <form onSubmit={handleRegister}>
        <label>Email:</label><br />
        <input
          type="email"
          placeholder="π.χ. user@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <label>Κωδικός:</label><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /><br />

        <label>Ρόλος:</label><br />
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="APPLICANT">Υποψήφιος</option>
          <option value="COMPANY">Εταιρεία</option>
        </select><br /><br />

        <button type="submit">✅ Εγγραφή</button>
      </form>

      {errorMessage && (
        <p style={{ color: 'red', marginTop: '1rem' }}>{errorMessage}</p>
      )}

      <CsrfDebugPanel />
    </div>
  );
};

export default RegisterPage;
