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

  const fetchApplications = (jobId) => {
  axios.get(`http://localhost:8080/api/applications/job/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` }
  }).then(res => {
    setJobs(prev =>
      prev.map(j => j.id === jobId ? { ...j, applications: res.data } : j)
    );
  }).catch(err => {
    console.error('❌ Αιτήσεις δεν φορτώθηκαν', err);
  });
};

const approveApplication = (id) => {
  axios.put(`http://localhost:8080/api/applications/${id}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  }).then(() => {
    alert("✅ Αίτηση εγκρίθηκε");
    fetchJobs(); // reload
  });
};

const rejectApplication = (id) => {
  axios.delete(`http://localhost:8080/api/applications/${id}/reject`, {
    headers: { Authorization: `Bearer ${token}` }
  }).then(() => {
    alert("❌ Αίτηση απορρίφθηκε");
    fetchJobs(); // reload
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

    {/* ✨ Λίστα αιτήσεων */}
    <button onClick={() => fetchApplications(job.id)}>📄 Δες αιτήσεις</button>

    {job.applications && job.applications.length > 0 && (
      <div style={{ marginTop: '1rem', backgroundColor: '#f9f9f9', padding: '1rem' }}>
        <h4>🗂️ Αιτήσεις:</h4>
        {job.applications.map(app => (
          <div key={app.id} style={{ marginBottom: '0.5rem' }}>
            <p><strong>Υποψήφιος:</strong> {app.applicant?.email}</p>
            <p><strong>Κατάσταση:</strong> {app.status}</p>
            {app.status === "PENDING" && (
              <>
                <button onClick={() => approveApplication(app.id)}>✅ Έγκριση</button>
                <button onClick={() => rejectApplication(app.id)}>❌ Απόρριψη</button>
              </>
            )}
          </div>
        ))}
      </div>
    )}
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
