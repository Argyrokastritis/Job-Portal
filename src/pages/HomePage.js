import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>👔 Εφαρμογή Εύρεσης Εργασίας</h1>
      <p>Καλώς ήρθες! Επίλεξε μία από τις παρακάτω ενέργειες:</p>
      <br />
      <button onClick={() => navigate('/login')} style={{ marginRight: '1rem' }}>
        🔐 Σύνδεση
      </button>
      <button onClick={() => navigate('/register')}>
        📝 Εγγραφή
      </button>
    </div>
  );
};

export default HomePage;
