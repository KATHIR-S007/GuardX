/**
 * Purpose Page - Step 3 of GuardX
 * Collect user's stated purpose for the app
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import PurposeForm from '../components/PurposeForm';
import NeonButton from '../components/NeonButton';

function PurposePage({ state }) {
  const navigate = useNavigate();

  const handleSubmit = async (purpose, jobId) => {
    // Store purpose and jobId in app state
    state.setPurpose(purpose);
    state.setJobId(jobId);

    // Redirect to analysis page
    navigate('/analysis');
  };

  const handleBack = () => {
    navigate('/permissions');
  };

  return (
    <div className="min-h-screen p-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 fade-in">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-glow-text">What's this app for?</span>
          </h1>
          <p className="text-gray-400">
            Tell us the app's purpose so we can detect permission mismatches
          </p>
        </div>

        {/* Form */}
        <div className="glass-card p-8 mb-8 slide-in-up">
          <PurposeForm
            fileId={state.fileId}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Navigation */}
        <NeonButton
          onClick={handleBack}
          variant="secondary"
          className="w-full"
        >
          ← Back
        </NeonButton>
      </div>
    </div>
  );
}

export default PurposePage;
