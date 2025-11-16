import React, { useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import CsrfDebugPanel from './CsrfDebugPanel';
import { useNavigate } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [applicantFullName, setApplicantFullName] = useState('');
  const [role, setRole] = useState('APPLICANT');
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
        {
          email,
          password,
          role,
          username,
          companyName: role === 'COMPANY' ? companyName : null,
          fullName: role === 'APPLICANT' ? applicantFullName : null
        },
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
      setUsername('');
      setCompanyName('');
      setApplicantFullName('');
      setRole('APPLICANT');
      setErrorMessage('');

      // 👉 Redirect στο login page
      navigate('/login');

    } catch (error) {
      console.error('Registration error:', error);
      setErrorMessage('❌ Ο χρήστης υπάρχει ήδη. Κάνε login.');

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="register-container">
        <h2>🔐 Εγγραφή Χρήστη</h2>
        <form onSubmit={handleRegister}>
          <label>Όνομα Χρήστη:</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Email:</label>
          <input
            type="email"
            placeholder="π.χ. user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Κωδικός:</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Ρόλος:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="APPLICANT">Υποψήφιος</option>
            <option value="COMPANY">Εταιρεία</option>
          </select>

          {role === 'COMPANY' && (
            <>
              <label>Όνομα Εταιρείας:</label>
              <input
                type="text"
                placeholder="π.χ. TechCorp"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </>
          )}

          {role === 'APPLICANT' && (
            <>
              <label>Ονοματεπώνυμο:</label>
              <input
                type="text"
                placeholder="π.χ. Γιάννης Παπαδόπουλος"
                value={applicantFullName}
                onChange={(e) => setApplicantFullName(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit">✅ Εγγραφή</button>
        </form>

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <CsrfDebugPanel />
      </div>
    </div>
  );
};

export default RegisterPage;

