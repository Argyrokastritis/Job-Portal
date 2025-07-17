// src/App.js

import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage'; // Αν την έχεις έτοιμη

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Job Portal Frontend</h1>
        <p>Welcome to the Job Portal application!</p>

        {/* Πλοήγηση */}
        <nav>
          <Link to="/register">Register</Link> |{' '}
          <Link to="/login">Login</Link>
        </nav>

        {/* Διαδρομές */}
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} /> {/* Προσθήκη όταν τη φτιάξεις */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;



