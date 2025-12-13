/**
 * Risk Scorer Service
 * Calculates security risk score (0-100) based on permissions and mismatches
 */

/**
 * Calculate risk score
 * 
 * @param {Array} permissions - Array of permission objects
 * @param {Object} mismatches - Mismatch report from permissionMatcher
 * @returns {number} Risk score 0-100
 */
function calculateScore(permissions, mismatches) {
  // Improved risk score formula: strongly penalize high dangerous count, suspicious, and combos
  const total = permissions.length || 1;
  const dangerous = permissions.filter(p => p.level === 'dangerous').length;
  const signature = permissions.filter(p => p.level === 'signature').length;
  const suspicious = mismatches.suspicious.length;
  const unexpected = mismatches.unexpected.length;

  // Main risk: dangerous permissions (quadratic impact for high counts)
  let dangerousScore = (dangerous / total) * 60 + (dangerous > 10 ? (dangerous - 10) * 2 : 0);
  // Suspicious mismatches are very bad
  let suspiciousScore = suspicious * 8;
  // Signature permissions are rare but important
  let signatureScore = signature * 3;
  // Unexpected categories are moderate
  let unexpectedScore = unexpected * 3;

  // Bonus for dangerous combos
  let comboScore = 0;
  const hasSMSAndContacts = permissions.some(p => p.name === 'android.permission.READ_SMS') &&
                            permissions.some(p => p.name === 'android.permission.READ_CONTACTS');
  if (hasSMSAndContacts) comboScore += 8;

  const hasLocationAndContacts = permissions.some(p => p.name.includes('LOCATION')) &&
                                 permissions.some(p => p.name.includes('CONTACT'));
  if (hasLocationAndContacts) comboScore += 6;

  const hasCameraAndMicrophone = permissions.some(p => p.name === 'android.permission.CAMERA') &&
                                 permissions.some(p => p.name === 'android.permission.RECORD_AUDIO');
  if (hasCameraAndMicrophone) comboScore += 10;

  // Final score sum
  let score = dangerousScore + suspiciousScore + signatureScore + unexpectedScore + comboScore;
  // Clamp 0-100
  return Math.max(0, Math.min(Math.round(score), 100));
}

/**
 * Get risk level description
 * 
 * @param {number} score - Risk score 0-100
 * @returns {Object} Risk level info
 */
function getRiskLevel(score) {
  if (score <= 20) {
    return {
      level: 'LOW',
      color: '#10b981',
      emoji: '✓',
      description: 'Low risk. Permissions align well with app purpose.',
    };
  }
  if (score <= 40) {
    return {
      level: 'MODERATE',
      color: '#f59e0b',
      emoji: '⚠',
      description: 'Moderate risk. App has some unnecessary permissions.',
    };
  }
  if (score <= 60) {
    return {
      level: 'HIGH',
      color: '#ef4444',
      emoji: '!',
      description: 'High risk. App requests many permissions not expected for its purpose.',
    };
  }
  return {
    level: 'CRITICAL',
    color: '#7c2d12',
    emoji: '✕',
    description: 'Critical risk. Severe permission mismatches detected.',
  };
}

module.exports = {
  calculateScore,
  getRiskLevel,
};
