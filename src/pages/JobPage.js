import React, { useEffect, useState } from 'react';
import axios from 'axios';

const JobPage = () => {
  const [Job, setJob] = useState([]);
  const [error, setError] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
  const storedRole = localStorage.getItem('userRole');
  //const token = localStorage.getItem('token'); // ✅ βεβαιώσου ότι είναι το ίδιο κλειδί που αποθηκεύεις στο login

  setRole(storedRole);

  axios.get('http://localhost:8080/api/jobs')

    .then(res => setJob(res.data))
    .catch(err => {
      console.error('❌ Error fetching Job:', err);
      setError('Αποτυχία φόρτωσης αγγελιών.');
    });
}, []);


  const handleApply = (jobId) => {
  const token = localStorage.getItem('token');

  axios.post(`http://localhost:8080/api/applications/apply/${jobId}`, {
    coverLetter: "Θα ήθελα να υποβάλω αίτηση." // Μπορείς να βάλεις input στο UI
  }, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })
  .then(() => {
    alert('✅ Η αίτηση υποβλήθηκε με επιτυχία!');
  })
  .catch(err => {
    console.error('❌ Error submitting application:', err);
    alert('❌ Αποτυχία υποβολής αίτησης.');
  });
};


  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>📋 Αγγελίες Εργασίας</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {Job.length === 0 ? (
        <p>Δεν υπάρχουν διαθέσιμες αγγελίες.</p>
      ) : (
        Job.map(job => (
          <div key={job.id} style={{
            border: '1px solid #ccc',
            padding: '1rem',
            marginBottom: '1rem',
            borderRadius: '8px'
          }}>
            <h3>{job.title}</h3>
            <p><strong>Περιγραφή:</strong> {job.description}</p>
            <p><strong>Τοποθεσία:</strong> {job.location}</p>
            <p><strong>Εταιρεία:</strong> {job.companyName}</p>

            {role === 'APPLICANT' && (
              <button onClick={() => handleApply(job.id)}>📨 Υποβολή αίτησης</button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default JobPage;
