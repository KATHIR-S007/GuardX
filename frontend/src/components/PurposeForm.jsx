/**
 * Purpose Form Component
 * Collect user's stated purpose for the app
 */

import React, { useState } from 'react';
import { startAnalysis } from '../api/api';
import NeonButton from './NeonButton';

const COMMON_PURPOSES = [
  'Photo editor',
  'Messaging app',
  'GPS navigation',
  'Music player',
  'File manager',
  'Video player',
  'Contacts manager',
  'Calendar app',
];

function PurposeForm({ fileId, onSubmit }) {
  const [purpose, setPurpose] = useState('');
  const [selectedPresets, setSelectedPresets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePresetClick = (preset) => {
    if (selectedPresets.includes(preset)) {
      setSelectedPresets(selectedPresets.filter(p => p !== preset));
    } else {
      setSelectedPresets([...selectedPresets, preset]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalPurpose = purpose || selectedPresets.join(', ') || 'General purpose app';

    if (!finalPurpose.trim()) {
      setError('Please enter or select a purpose');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { jobId } = await startAnalysis(fileId, finalPurpose);
      onSubmit?.(finalPurpose, jobId);
    } catch (err) {
      setError(err.message || 'Failed to start analysis');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Text Input */}
      <div>
        <label className="block text-sm font-medium mb-3 text-gray-300">
          Describe the app's purpose (optional)
        </label>
        <textarea
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="E.g., 'This is a photo editor app that lets me edit images and apply filters'"
          className="w-full p-4 bg-dark-card border border-neon-blue border-opacity-20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-opacity-50 focus:shadow-neon-glow transition-all resize-none"
          rows={4}
        />
      </div>

      {/* Preset Options */}
      <div>
        <label className="block text-sm font-medium mb-3 text-gray-300">
          Or select common app types:
        </label>
        <div className="grid grid-cols-2 gap-2">
          {COMMON_PURPOSES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={`p-3 rounded-lg border transition-all ${
                selectedPresets.includes(preset)
                  ? 'border-neon-blue bg-neon-blue bg-opacity-20 text-neon-blue'
                  : 'border-gray-600 bg-gray-600 bg-opacity-10 text-gray-300 hover:border-neon-blue hover:border-opacity-50'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 bg-red-500 bg-opacity-10 border border-red-500 border-opacity-30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <NeonButton
        type="submit"
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Starting Analysis...' : 'Start Security Analysis'}
      </NeonButton>
    </form>
  );
}

export default PurposeForm;
