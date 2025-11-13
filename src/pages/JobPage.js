import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './JobPage.css';

const JobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole);

    axios.get('http://localhost:8080/api/jobs')
      .then(res => setJobs(res.data))
      .catch(err => {
        console.error('❌ Error fetching jobs:', err);
        setError('Αποτυχία φόρτωσης αγγελιών.');
      });
  }, []);

  const handleApply = (jobId) => {
    const token = localStorage.getItem('token');

    axios.post(`http://localhost:8080/api/applications/apply/${jobId}`, {
      coverLetter: "Θα ήθελα να υποβάλω αίτηση."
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
    <div className="page-wrapper">
      <div className="content-column">
        <h2>📋 Αγγελίες Εργασίας</h2>

        {error && <p className="error-message">{error}</p>}

        {jobs.length === 0 ? (
          <p>Δεν υπάρχουν διαθέσιμες αγγελίες.</p>
        ) : (
          jobs.map(job => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p><strong>Περιγραφή:</strong> {job.description}</p>
              <p><strong>Τοποθεσία:</strong> {job.location}</p>
              <p><strong>Εταιρεία:</strong> {job.companyName}</p>

              {role === 'APPLICANT' && (
                <button 
                  className="apply-btn" 
                  onClick={() => handleApply(job.id)}
                >
                  📨 Υποβολή αίτησης
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobPage;

