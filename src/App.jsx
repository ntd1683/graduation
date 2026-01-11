import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GraduationInvitationPage from './GraduationInvitationPage';
import ConfettiTest from './ConfettiTest';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/confetti-test" element={<ConfettiTest />} />
          <Route path="/" element={<GraduationInvitationPage />} />
          <Route path="/:personName" element={<GraduationInvitationPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
