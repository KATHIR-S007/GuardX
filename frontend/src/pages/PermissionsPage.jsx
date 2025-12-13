/**
 * Permissions Page - Step 2 of GuardX
 * Show extracted permissions and allow review
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PermissionList from '../components/PermissionList';
import NeonButton from '../components/NeonButton';

function PermissionsPage({ state }) {
  const navigate = useNavigate();
  const [showDescriptions, setShowDescriptions] = useState(true);

  const handleNext = () => {
    navigate('/purpose');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen p-4 py-8 mt-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 fade-in text-center">
          <h1 className="text-5xl font-bold mb-4">
            <span className="neon-glow-text">Extracted Permissions</span>
          </h1>
          <p className="text-gray-400 text-lg">
            {state.permissions.length} permissions found
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center mb-8">
          <label className="flex items-center gap-3 cursor-pointer glass-card px-6 py-3 rounded-xl hover:scale-105 transition-all">
            <input
              type="checkbox"
              checked={showDescriptions}
              onChange={(e) => setShowDescriptions(e.target.checked)}
              className="w-5 h-5 rounded accent-cyan-500 cursor-pointer"
            />
            <span className="text-base text-gray-200 font-medium">Show descriptions</span>
          </label>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="glass-card p-6 text-center hover:scale-105 transition-all">
            <div className="text-4xl font-bold text-red-400 mb-2">
              {state.permissions.filter(p => p.level === 'dangerous').length}
            </div>
            <div className="text-base text-gray-400 font-medium">Dangerous</div>
          </div>
          <div className="glass-card p-6 text-center hover:scale-105 transition-all">
            <div className="text-4xl font-bold text-cyan-400 mb-2">
              {state.permissions.filter(p => p.level === 'normal').length}
            </div>
            <div className="text-base text-gray-400 font-medium">Normal</div>
          </div>
          <div className="glass-card p-6 text-center hover:scale-105 transition-all">
            <div className="text-4xl font-bold text-purple-400 mb-2">
              {state.permissions.filter(p => p.level === 'signature').length}
            </div>
            <div className="text-base text-gray-400 font-medium">Signature</div>
          </div>
        </div>

        {/* Permission List */}
        <div className="glass-card p-8 mb-10 slide-in-up">
          <PermissionList
            permissions={state.permissions}
            showDescriptions={showDescriptions}
          />
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto">
          <NeonButton
            onClick={handleBack}
            variant="secondary"
            className="flex-1"
          >
            <span className="flex items-center justify-center gap-2">
              <span>←</span>
              <span>Back</span>
            </span>
          </NeonButton>
          <NeonButton
            onClick={handleNext}
            className="flex-1"
          >
            <span className="flex items-center justify-center gap-2">
              <span>Next: Enter Purpose</span>
              <span>→</span>
            </span>
          </NeonButton>
        </div>
      </div>
    </div>
  );
}

export default PermissionsPage;
