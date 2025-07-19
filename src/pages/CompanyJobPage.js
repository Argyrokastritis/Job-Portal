import React, { useEffect, useState } from 'react';
import axios from 'axios';
import JobForm from '../components/JobForm';

const CompanyJobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchJobs = () => {
    axios.get('http://localhost:8080/api/company/jobs', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setJobs(res.data))
      .catch(err => {
        console.error('❌ Error fetching jobs:', err);
        setError('⛔ Αποτυχία φόρτωσης αγγελιών.');
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>🏢 Οι Αγγελίες σας</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 🔁 Λίστα αγγελιών */}
      {jobs.length === 0 ? (
        <p>Δεν υπάρχουν αγγελίες ακόμα.</p>
      ) : (
        jobs.map(job => (
          <div key={job.id} style={{
            border: '1px solid #ccc',
            padding: '1rem',
            marginBottom: '1rem',
            borderRadius: '8px'
          }}>
            <h3>{job.title}</h3>
            <p><strong>Τοποθεσία:</strong> {job.location}</p>
            <p><strong>Μισθός:</strong> {job.salaryRange}</p>
            <p><strong>Περιγραφή:</strong> {job.description}</p>
            {/* ✨ Μπορείς να προσθέσεις κουμπί "Δες αιτήσεις" */}
          </div>
        ))
      )}

      <hr style={{ margin: '2rem 0' }} />

      {/* 📝 Δημιουργία νέας θέσης */}
      <JobForm onJobCreated={fetchJobs} />
    </div>
  );
};

export default CompanyJobPage;
