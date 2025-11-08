import { useState, useEffect } from 'react';
import ScrollToTop from './components/ScrollToTop';
import Disclaimer from './pages/DisclaimerPage';
import LegalSolutionsPage from './pages/LegalSolutionsPage';
import LegalQueryPage from './pages/LegalQueryPage';
import StartupCompliance from './pages/StartupCompliance';
import Aboutus from './pages/Aboutus';
import Civil_issues from './pages/Civil_issues';
import Disputeresolution from './pages/Disputeresolution';
import Govinitiatives from './pages/Govinitiatives';
import Miscellaneous from './pages/Miscellaneous';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import UserDashboard from './pages/UserDashboard';
import UserQuery from './pages/UserQuery';
import GoogleCallback from './pages/GoogleCallback';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const isAccepted = localStorage.getItem('disclaimerAccepted');
    if (isAccepted === 'true') setAccepted(true);
  }, []);

  const handleAccept = () => {
    setAccepted(true);
    localStorage.setItem('disclaimerAccepted', 'true');
  };

  return (
    <Router>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<LegalSolutionsPage />} />
        <Route path="/ask-query" element={<LegalQueryPage />} />
        <Route path="/startup" element={<StartupCompliance />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/civil" element={<Civil_issues />} />
        <Route path="/dispute" element={<Disputeresolution />} />
        <Route path="/initiatives" element={<Govinitiatives />} />
        <Route path="/miscellaneous" element={<Miscellaneous />} />
        <Route path="/disclaimer" element={<Disclaimer isModal={false} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/auth/google/success/*" element={<GoogleCallback />} />
       <Route path="/profile" element={<ProfilePage />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />
        <Route path="/UserQuery" element={<UserQuery />} />
      </Routes>

      {!accepted && <Disclaimer isModal={true} onAccept={handleAccept} />}
    </Router>
  );
}

export default App;
