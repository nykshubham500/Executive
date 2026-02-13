import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Repository from './pages/Repository';
import ReportDetails from './pages/ReportDetails';
import SubmitReport from './pages/SubmitReport';
import Approvals from './pages/Approvals';
import Projects from './pages/Projects';
import NewProject from './pages/NewProject';
import Admin from './pages/Admin';

const Placeholder = ({ title }) => (
  <div style={{ padding: '2rem', color: 'white', textAlign: 'center' }}>
    <h1>{title}</h1>
    <p>Work in Progress</p>
  </div>
);

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/repository" element={<Repository />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/new" element={<NewProject />} />
        <Route path="/report/:id" element={<ReportDetails />} />
        <Route path="/submit" element={<SubmitReport />} />
        <Route path="/approvals" element={<Approvals />} />
        <Route path="/timeline" element={<Placeholder title="Timeline" />} />
        <Route path="/admin" element={<Admin />} />
      </Routes >
    </Router >
  );
};

export default App;
