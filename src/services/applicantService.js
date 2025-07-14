import axios from 'axios';

const API_URL = 'http://localhost:8080/api/applicants';

export const getAllApplicants = () => {
  return axios.get(API_URL);
};

export const createApplicant = (applicant) => {
  return axios.post(API_URL, applicant);
};

// Μπορείς να προσθέσεις update, delete κτλ.
