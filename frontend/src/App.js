/**
 * GuardX Frontend - Main App Component
 * Multi-step UI for APK security analysis with Authentication
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UploadPage from './pages/UploadPage';
import PermissionsPage from './pages/PermissionsPage';
import PurposePage from './pages/PurposePage';
import AnalysisPage from './pages/AnalysisPage';
import ResultPage from './pages/ResultPage';

function App() {
  // Global state for multi-step flow
  const [fileId, setFileId] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [purpose, setPurpose] = useState('');
  const [jobId, setJobId] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  const appState = {
    fileId,
    setFileId,
    permissions,
    setPermissions,
    purpose,
    setPurpose,
    jobId,
    setJobId,
    analysisResult,
    setAnalysisResult,
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen text-white relative">
          <Routes>
            {/* Default Route - Landing Page */}
            <Route path="/" element={<><Navbar /><LandingPage /></>} />
            
            {/* Public Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected APK Analysis Routes */}
            <Route
              path="/upload"
              element={
                <ProtectedRoute>
                  <><Navbar /><UploadPage state={appState} /></>
                </ProtectedRoute>
              }
            />
            <Route
              path="/permissions"
              element={
                <ProtectedRoute>
                  {fileId ? <><Navbar /><PermissionsPage state={appState} /></> : <Navigate to="/" />}
                </ProtectedRoute>
              }
            />
            <Route
              path="/purpose"
              element={
                <ProtectedRoute>
                  {fileId ? <><Navbar /><PurposePage state={appState} /></> : <Navigate to="/" />}
                </ProtectedRoute>
              }
            />
            <Route
              path="/analysis"
              element={
                <ProtectedRoute>
                  {jobId ? <><Navbar /><AnalysisPage state={appState} /></> : <Navigate to="/" />}
                </ProtectedRoute>
              }
            />
            <Route
              path="/result"
              element={
                <ProtectedRoute>
                  {analysisResult ? <><Navbar /><ResultPage state={appState} /></> : <Navigate to="/" />}
                </ProtectedRoute>
              }
            />
            
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;