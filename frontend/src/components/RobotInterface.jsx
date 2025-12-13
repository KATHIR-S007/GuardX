/**
 * Robot Interface Component
 * Main animated robot UI with progress console
 */

import React, { useState, useEffect } from 'react';
import RobotAnimation from './RobotAnimation';

function RobotInterface({ jobId }) {
  const [messages, setMessages] = useState(['🤖 Initializing analysis...']);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('analyzing');

  useEffect(() => {
    const getSSEUrl = () => {
      const hostname = window.location.hostname;
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return `http://localhost:5000/api/analyze/progress?jobId=${jobId}`;
      }
      return `http://${hostname}:5000/api/analyze/progress?jobId=${jobId}`;
    };

    const eventSource = new EventSource(getSSEUrl());

    eventSource.addEventListener('progress', (e) => {
      const data = JSON.parse(e.data);
      setProgress(data.percent);
      setMessages(prev => [...prev, `📊 ${data.message}`]);
    });

    eventSource.addEventListener('final', (e) => {
      setStatus('complete');
      setMessages(prev => [...prev, '✅ Analysis complete!']);
      eventSource.close();
    });

    eventSource.addEventListener('error', (e) => {
      setStatus('error');
      setMessages(prev => [...prev, '❌ Error during analysis']);
      eventSource.close();
    });

    return () => eventSource.close();
  }, [jobId]);

  return (
    <div className="glass-card p-8 slide-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Robot Animation */}
        <div className="flex items-center justify-center">
          <RobotAnimation status={status} progress={progress} />
        </div>

        {/* Console Output */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-neon-blue">Analysis Console</h2>

          <div className="bg-dark-card bg-opacity-50 border border-neon-blue border-opacity-20 rounded-lg p-4 h-64 overflow-y-auto space-y-2 font-mono text-sm">
            {messages.map((msg, idx) => (
              <div key={idx} className="text-gray-300 animate-fadeIn">
                &gt; {msg}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between mb-2">
              <span className="text-xs text-gray-400">Progress</span>
              <span className="text-xs text-neon-blue">{progress}%</span>
            </div>
            <div className="w-full bg-dark-card rounded-full h-2 overflow-hidden border border-neon-blue border-opacity-20">
              <div
                className="bg-gradient-to-r from-neon-blue to-neon-purple h-full transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RobotInterface;
