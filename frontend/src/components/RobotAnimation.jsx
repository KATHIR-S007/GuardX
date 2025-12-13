/**
 * Robot Animation Component
 * Animated robot avatar with Lottie or CSS animations
 */

import React, { useEffect, useState } from 'react';

function RobotAnimation({ status = 'analyzing', progress = 0 }) {
  // Since we don't have Lottie JSON files yet, we'll use CSS animations
  // The robot is represented as an SVG-like ASCII art with animated elements

  const getEmoji = () => {
    switch (status) {
      case 'complete':
        return '😊';
      case 'error':
        return '😞';
      default:
        return '🤖';
    }
  };

  const getRotation = () => {
    return status === 'analyzing' ? 'robot-float' : '';
  };

  return (
    <div className={`flex flex-col items-center justify-center ${getRotation()}`}>
      {/* Robot Head */}
      <div className="text-9xl mb-4 animate-pulse" style={{
        filter: status === 'complete' ? 'brightness(1.2)' : 'brightness(1)',
        animation: status === 'analyzing' ? 'robot-float 3s ease-in-out infinite' : 'none',
      }}>
        {getEmoji()}
      </div>

      {/* Status Text */}
      <div className="text-center">
        <h3 className="text-lg font-bold text-neon-blue mb-2">
          {status === 'analyzing' && 'Analyzing...'}
          {status === 'complete' && 'Complete!'}
          {status === 'error' && 'Error occurred'}
        </h3>

        {/* Scanning animation */}
        {status === 'analyzing' && (
          <div className="flex gap-1 justify-center">
            <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        )}
      </div>

      {/* Eye glow indicator */}
      <div className="mt-6 flex gap-2">
        <div className={`w-3 h-3 rounded-full ${
          progress > 30 ? 'bg-neon-blue shadow-neon-glow' : 'bg-gray-600'
        }`}></div>
        <div className={`w-3 h-3 rounded-full ${
          progress > 60 ? 'bg-neon-cyan shadow-neon-glow' : 'bg-gray-600'
        }`}></div>
        <div className={`w-3 h-3 rounded-full ${
          progress > 90 ? 'bg-neon-purple shadow-neon-glow-purple' : 'bg-gray-600'
        }`}></div>
      </div>
    </div>
  );
}

export default RobotAnimation;
