import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <div className="home-container">
        <h1>Εφαρμογή Εύρεσης Εργασίας</h1>
        <p>Έχεις ήδη λογαριασμό; Σύνδεση ή αλλιώς Εγγραφή</p>
        <div className="home-buttons">
          <button onClick={() => navigate('/login')}>
            Σύνδεση
          </button>
          <button 
            onClick={() => navigate('/register')} 
            className="register-btn"
          >
            Εγγραφή
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

