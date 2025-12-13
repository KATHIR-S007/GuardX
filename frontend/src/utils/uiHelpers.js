/**
 * UI Helpers
 * Utility functions for UI formatting and calculations
 */

/**
 * Format file size for display
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get risk level description
 */
export function getRiskLevelDescription(score) {
  if (score <= 20) {
    return {
      level: 'LOW',
      emoji: '✓',
      color: '#10b981',
      description: 'Safe to install',
    };
  }
  if (score <= 40) {
    return {
      level: 'MODERATE',
      emoji: '⚠',
      color: '#f59e0b',
      description: 'Review permissions',
    };
  }
  if (score <= 60) {
    return {
      level: 'HIGH',
      emoji: '!',
      color: '#ef4444',
      description: 'High risk - Be cautious',
    };
  }
  return {
    level: 'CRITICAL',
    emoji: '✕',
    color: '#7c2d12',
    description: 'Not recommended',
  };
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text, length = 50) {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Delay promise
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default {
  formatFileSize,
  getRiskLevelDescription,
  truncate,
  delay,
};
