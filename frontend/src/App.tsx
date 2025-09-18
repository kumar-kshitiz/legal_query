import React from 'react';
import ScrollToTop from './components/ScrollToTop';
import LegalSolutionsPage from './pages/LegalSolutionsPage';
import LegalQueryPage from './pages/LegalQueryPage';
import StartupCompliance from './pages/StartupCompliance';
import Aboutus from './pages/Aboutus';
import Civil_issues from './pages/Civil_issues';
import Disputeresolution from './pages/Disputeresolution';
import Govinitiatives from './pages/Govinitiatives';
import Miscellaneous from './pages/Miscellaneous';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LegalSolutionsPage />} />
        <Route path="/ask-query" element={<LegalQueryPage />} />
        <Route path="/startup" element={<StartupCompliance/>} />
        <Route path="/about" element={<Aboutus/>} />
        <Route path="/civil" element={<Civil_issues/>} />
        <Route path="/dispute" element={<Disputeresolution/>} />
        <Route path="/initiatives" element={<Govinitiatives/>} />
        <Route path="/miscellaneous" element={<Miscellaneous/>} />
      </Routes>
    </Router>
  );
}

export default App;
