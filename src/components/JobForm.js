import React, { useState } from 'react';
import axios from 'axios';

const JobForm = ({ onJobCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      await axios.post(
        'http://localhost:8080/api/company/jobs',
        { title, description, location, salaryRange },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      setSuccessMessage('✅ Η αγγελία δημιουργήθηκε!');
      setTitle('');
      setDescription('');
      setLocation('');
      setSalaryRange('');
      setErrorMessage('');

      if (onJobCreated) {
        onJobCreated(); // ενημέρωσε την λίστα αγγελιών (αν χρειάζεται)
      }
    } catch (error) {
      console.error('❌ Σφάλμα δημιουργίας αγγελίας:', error);
      setErrorMessage('⛔ Αποτυχία δημιουργίας αγγελίας.');
    }
  };

  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '1rem',
      borderRadius: '8px',
      width: '100%',
      maxWidth: '600px',
      margin: '2rem auto',
      fontFamily: 'Arial'
    }}>
      <h2>➕ Δημιουργία Νέας Θέσης</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Τίτλος"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
        />
        <textarea
          placeholder="Περιγραφή"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
        />
        <input
          type="text"
          placeholder="Τοποθεσία"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
        />
        <input
          type="text"
          placeholder="Εύρος μισθού (π.χ. 1000€ - 1500€)"
          value={salaryRange}
          onChange={(e) => setSalaryRange(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
        />
        <button type="submit" style={{ width: '100%' }}>📨 Αποθήκευση</button>
      </form>

      {successMessage && (
        <p style={{ color: 'green', marginTop: '1rem' }}>{successMessage}</p>
      )}
      {errorMessage && (
        <p style={{ color: 'red', marginTop: '1rem' }}>{errorMessage}</p>
      )}
    </div>
  );
};

export default JobForm;
