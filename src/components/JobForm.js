import React, { useState } from 'react';
import axios from 'axios';
import './JobForm.css';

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
        onJobCreated();
      }
    } catch (error) {
      console.error('❌ Σφάλμα δημιουργίας αγγελίας:', error);
      setErrorMessage('⛔ Αποτυχία δημιουργίας αγγελίας.');
    }
  };

  return (
    <div className="jobform-container">
      <h2> Δημιουργία Νέας Θέσης</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Τίτλος"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Περιγραφή"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
        />
        <input
          type="text"
          placeholder="Τοποθεσία"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Εύρος μισθού (π.χ. 1000€ - 1500€)"
          value={salaryRange}
          onChange={(e) => setSalaryRange(e.target.value)}
        />
        <button type="submit"> Αποθήκευση</button>
      </form>

      {successMessage && <p className="success-message">{successMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
};

export default JobForm;

