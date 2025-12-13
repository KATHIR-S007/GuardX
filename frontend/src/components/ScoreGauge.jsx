/**
 * Score Gauge Component
 * Animated circular gauge showing risk score (0-100)
 */

import React, { useEffect, useRef } from 'react';

function ScoreGauge({ score = 0 }) {
  const svgRef = useRef(null);

  useEffect(() => {
    // Animate the gauge on mount
    if (!svgRef.current) return;

    const circle = svgRef.current.querySelector('circle');
    if (circle) {
      circle.style.animation = 'scoreGaugeAnimated 2s ease-out forwards';
    }
  }, [score]);

  // Determine color based on score
  const getColor = () => {
    if (score <= 20) return '#10b981'; // green
    if (score <= 40) return '#f59e0b'; // yellow
    if (score <= 60) return '#ef4444'; // red
    return '#7c2d12'; // dark red
  };

  // Determine glow color
  const getGlowColor = () => {
    if (score <= 20) return 'rgba(16, 185, 129, 0.5)';
    if (score <= 40) return 'rgba(245, 158, 11, 0.5)';
    if (score <= 60) return 'rgba(239, 68, 68, 0.5)';
    return 'rgba(124, 45, 18, 0.5)';
  };

  // Calculate circumference and stroke offset
  const circumference = 2 * Math.PI * 45;
  const strokeOffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* SVG Gauge */}
      <svg
        ref={svgRef}
        className="w-full h-full transform -rotate-90"
        viewBox="0 0 120 120"
      >
        {/* Background circle */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#1a1f2e"
          strokeWidth="8"
        />

        {/* Animated gauge circle */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={getColor()}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 10px ${getGlowColor()})`,
            transition: 'stroke-dashoffset 2s ease-out',
          }}
        />
      </svg>

      {/* Score text */}
      <div className="absolute text-center">
        <div className="text-5xl font-bold" style={{ color: getColor() }}>
          {score}
        </div>
        <div className="text-sm text-gray-400">/100</div>
      </div>

      {/* Risk level indicator */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full mt-4">
        <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{
          backgroundColor: `${getColor()}20`,
          color: getColor(),
          border: `1px solid ${getColor()}`,
        }}>
          {score <= 20 && 'LOW RISK'}
          {score > 20 && score <= 40 && 'MODERATE'}
          {score > 40 && score <= 60 && 'HIGH RISK'}
          {score > 60 && 'CRITICAL'}
        </span>
      </div>
    </div>
  );
}

export default ScoreGauge;
