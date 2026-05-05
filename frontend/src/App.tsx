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
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <nav style={{ backgroundColor: '#1f2937', color: 'white', padding: '1rem', textAlign: 'center' }}>
          <h1 style={{ margin: 0 }}>Student Report System</h1>
        </nav>
        <main style={{ flex: 1, padding: '1rem' }}>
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