/**
 * Analysis Page - Step 4 of GuardX
 * Show real-time progress with animated robot interface
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RobotInterface from '../components/RobotInterface';

function AnalysisPage({ state }) {
  const navigate = useNavigate();
  const [analysisComplete, setAnalysisComplete] = useState(false);

  useEffect(() => {
    // Monitor job progress via SSE
    const getSSEUrl = () => {
      const hostname = window.location.hostname;
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return `http://localhost:5000/api/analyze/progress?jobId=${state.jobId}`;
      }
      return `http://${hostname}:5000/api/analyze/progress?jobId=${state.jobId}`;
    };

    const eventSource = new EventSource(getSSEUrl());

    eventSource.addEventListener('final', (e) => {
      const data = JSON.parse(e.data);
      state.setAnalysisResult(data);
      setAnalysisComplete(true);

      // Redirect to result page after brief delay
      setTimeout(() => {
        eventSource.close();
        navigate('/result');
      }, 2000);
    });

    eventSource.addEventListener('error', (e) => {
      console.error('SSE Error:', e);
      eventSource.close();
    });

    return () => {
      eventSource.close();
    };
  }, [state.jobId, navigate, state]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <h1 className="text-3xl font-bold mb-2">
            <span className="neon-glow-text">Analyzing...</span>
          </h1>
        </div>

        {/* Robot Interface */}
        <RobotInterface jobId={state.jobId} />
      </div>
    </div>
  );
}

export default AnalysisPage;
