import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PatientLogin from './features/Patient/Login/ui/PatientLogin';

function App() {
  return (
    <Router>
      <Routes>
        {/* We will add Admin and Hospital logins here later! */}
        <Route path="/" element={<PatientLogin />} />
        
        {/* Placeholder for the dashboard we redirect to */}
        <Route path="/patient/dashboard" element={<h2>Welcome to Patient Dashboard. AI Chat coming soon!</h2>} />
      </Routes>
    </Router>
  );
}

export default App;