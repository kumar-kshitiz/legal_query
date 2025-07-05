import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LegalSolutionsPage from './pages/LegalSolutionsPage';
import LegalQueryPage from './pages/LegalQueryPage'; // ✅ import your query page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LegalSolutionsPage />} />
        <Route path="/ask-query" element={<LegalQueryPage />} />
      </Routes>
    </Router>
  );
}

export default App;
