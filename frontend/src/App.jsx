import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import Complaints from './pages/Complaints';
import ComplaintDetails from './pages/ComplaintDetails';

const STUDENT_NAME = 'ANSH SHARMA';
const STUDENT_ROLL_NUMBER = '2500320100227';

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>Campus Facility Complaint Management System</span>
          <span className="footer__student">
            <strong>{STUDENT_NAME}</strong> &middot; Roll No: <span className="mono">{STUDENT_ROLL_NUMBER}</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
