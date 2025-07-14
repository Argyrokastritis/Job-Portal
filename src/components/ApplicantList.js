import React, { useEffect, useState } from 'react';
import { getAllApplicants } from '../services/applicantService';

function ApplicantList() {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    getAllApplicants()
      .then(response => {
        setApplicants(response.data);
      })
      .catch(error => {
        console.error('Error fetching applicants:', error);
      });
  }, []);

  return (
    <div>
      <h2>Applicants</h2>
      <ul>
        {applicants.map(applicant => (
          <li key={applicant.id}>{applicant.firstName} {applicant.lastName}</li>
        ))}
      </ul>
    </div>
  );
}

export default ApplicantList;
