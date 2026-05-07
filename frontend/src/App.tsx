import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentForm from './pages/StudentForm';
import ReportGenerator from './pages/ReportGenerator';
import Settings from './pages/Settings';
import './styles/app.css';

const App: React.FC = () => {
  return (
    <Router>
      <div id="root">
        <nav>
          <h1>Student Report System</h1>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/student-form" element={<StudentForm />} />
            <Route path="/report-generator" element={<ReportGenerator />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;