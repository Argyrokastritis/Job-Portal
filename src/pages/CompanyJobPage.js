import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import JobForm from '../components/JobForm';
import './CompanyJobPage.css';

const CompanyJobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const fetchJobs = useCallback(() => {
  axios.get('http://localhost:8080/api/company/jobs', {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(res => {
      setJobs(res.data.jobs || []);
      setCompanyName(res.data.companyName || 'Η Εταιρεία σας');
    })
    .catch(err => {
      console.error('❌ Error fetching jobs:', err);
      setError('⛔ Αποτυχία φόρτωσης αγγελιών.');
    });
}, [token]); 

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
      fetchJobs();
    });
  };

  const rejectApplication = (id) => {
    axios.delete(`http://localhost:8080/api/applications/${id}/reject`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => {
      alert("❌ Αίτηση απορρίφθηκε");
      fetchJobs();
    });
  };

  useEffect(() => {
  fetchJobs();
}, [fetchJobs]);

  return (
    <div className="page-wrapper">
      <div className="content-column">

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <h1>Καλώς ήρθες, {companyName}</h1>
          <p>Διαχειρίσου τις αγγελίες σου και δες αιτήσεις υποψηφίων.</p>
        </div>

        <h2>🏢 Οι Αγγελίες σας</h2>
        {error && <p className="error-message">{error}</p>}

        {Array.isArray(jobs) && jobs.length === 0 ? (
          <p>Δεν υπάρχουν αγγελίες ακόμα.</p>
        ) : (
          Array.isArray(jobs) && jobs.map(job => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p><strong>Τοποθεσία:</strong> {job.location}</p>
              <p><strong>Μισθός:</strong> {job.salaryRange}</p>
              <p><strong>Περιγραφή:</strong> {job.description}</p>

              <button onClick={() => fetchApplications(job.id)}>📄 Δες αιτήσεις</button>

              {job.applications && job.applications.length > 0 && (
                <div className="applications-container">
                  <h4>🗂️ Αιτήσεις:</h4>
                  {job.applications.map(app => (
                    <div key={app.id} className="application-item">
                      <p><strong>Υποψήφιος:</strong> {app.applicant?.email}</p>
                      <p><strong>Κατάσταση:</strong> {app.status}</p>
                      {app.status === "PENDING" && (
                        <>
                          <button onClick={() => approveApplication(app.id)} className="approve-btn">✅ Έγκριση</button>
                          <button onClick={() => rejectApplication(app.id)} className="reject-btn">❌ Απόρριψη</button>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}

        <hr />

        <h2>📝 Κάνε μια νέα αγγελία</h2>
        <div className="form-wrapper">
          <JobForm onJobCreated={fetchJobs} />
        </div>
      </div>
    </div>
  );
};

export default CompanyJobPage;



