import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';

const CsrfDebugPanel = () => {
  const [csrfTokenCookie, setCsrfTokenCookie] = useState('');
  const [csrfHeader, setCsrfHeader] = useState('');
  const [jsessionid, setJsessionid] = useState('');
  const [status, setStatus] = useState('🔄');

  useEffect(() => {
    axios.get('http://localhost:8080/api/csrf-token', { withCredentials: true })
      .then(() => {
        const csrf = Cookies.get('XSRF-TOKEN');
        const jsid = Cookies.get('JSESSIONID');

        setCsrfTokenCookie(csrf || '❌ missing');
        setJsessionid(jsid || '❌ missing');
        setCsrfHeader(csrf || '❌ missing');

        if (csrf && jsid) {
          setStatus('✅ Tokens & Session Synchronized');
        } else {
          setStatus('❌ Missing session or token');
        }
      })
      .catch(err => {
        setStatus('❌ CSRF init failed');
        console.error(err);
      });
  }, []);

  return (
    <div style={{
      padding: '1rem',
      backgroundColor: '#f9f9f9',
      border: '1px solid #ddd',
      fontFamily: 'monospace',
      marginTop: '1rem'
    }}>
      <h3>🧪 CSRF Debug Panel</h3>
      <p><strong>XSRF-TOKEN (Cookie):</strong> {csrfTokenCookie}</p>
      <p><strong>X-XSRF-TOKEN (Header):</strong> {csrfHeader}</p>
      <p><strong>JSESSIONID (Cookie):</strong> {jsessionid}</p>
      <p><strong>Status:</strong> {status}</p>
    </div>
  );
};

export default CsrfDebugPanel;
