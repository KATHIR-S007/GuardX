/**
 * Permission Matcher Service
 * Maps permissions to features and detects mismatches with user purpose
 */

/**
 * Permission to feature mapping
 */
const permissionFeatureMap = {
  'android.permission.ACCESS_FINE_LOCATION': { feature: 'Location (GPS)', category: 'location' },
  'android.permission.ACCESS_COARSE_LOCATION': { feature: 'Location (Network)', category: 'location' },
  'android.permission.CAMERA': { feature: 'Camera', category: 'camera' },
  'android.permission.READ_CONTACTS': { feature: 'Read Contacts', category: 'contacts' },
  'android.permission.WRITE_CONTACTS': { feature: 'Write Contacts', category: 'contacts' },
  'android.permission.READ_CALENDAR': { feature: 'Read Calendar', category: 'calendar' },
  'android.permission.WRITE_CALENDAR': { feature: 'Write Calendar', category: 'calendar' },
  'android.permission.RECORD_AUDIO': { feature: 'Microphone', category: 'audio' },
  'android.permission.READ_SMS': { feature: 'Read SMS', category: 'sms' },
  'android.permission.SEND_SMS': { feature: 'Send SMS', category: 'sms' },
  'android.permission.READ_CALL_LOG': { feature: 'Read Call Log', category: 'calls' },
  'android.permission.WRITE_CALL_LOG': { feature: 'Write Call Log', category: 'calls' },
  'android.permission.INTERNET': { feature: 'Internet Access', category: 'network' },
  'android.permission.WRITE_EXTERNAL_STORAGE': { feature: 'Write Storage', category: 'storage' },
  'android.permission.READ_EXTERNAL_STORAGE': { feature: 'Read Storage', category: 'storage' },
};

/**
 * Purpose keywords mapping
 * Maps user purpose to expected permission categories
 */
const purposeKeywords = {
  'photo editor': ['camera', 'storage'],
  'messaging': ['sms', 'contacts', 'network'],
  'navigation': ['location', 'network'],
  'gallery': ['storage', 'camera'],
  'calculator': [],
  'notes': ['storage'],
  'weather': ['location', 'network'],
  'music': ['storage', 'audio'],
  'video': ['camera', 'storage', 'audio'],
  'social media': ['contacts', 'camera', 'storage', 'network'],
  'banking': ['network'],
  'fitness': ['location'],
  'health': ['network'],
  'email': ['contacts', 'network', 'storage'],
  'calendar': ['calendar', 'network'],
  'maps': ['location', 'network'],
};

/**
 * Find mismatches between permissions and user purpose
 * 
 * @param {Array} permissions - Array of permission objects
 * @param {string} purpose - User's stated purpose for the app
 * @returns {Object} Mismatch report
 */
function findMismatches(permissions, purpose) {
  const purposeLower = purpose.toLowerCase();
  const expectedCategories = findExpectedCategories(purposeLower);
  const actualCategories = extractPermissionCategories(permissions);

  const mismatches = {
    suspicious: [],
    unexpected: [],
    expectedMissing: [],
  };

  // Find suspicious permissions (dangerous permissions)
  permissions.forEach((perm) => {
    if (perm.level === 'dangerous') {
      const feature = permissionFeatureMap[perm.name];
      if (feature && !expectedCategories.includes(feature.category)) {
        mismatches.suspicious.push({
          permission: perm.name,
          feature: feature.feature,
          category: feature.category,
          reason: 'Dangerous permission not expected for this app type',
        });
      }
    }
  });

  // Find unexpected permission categories
  actualCategories.forEach((category) => {
    if (!expectedCategories.includes(category)) {
      mismatches.unexpected.push({
        category,
        reason: `App requests ${category} access, which seems unnecessary for ${purpose}`,
      });
    }
  });

  return mismatches;
}

/**
 * Extract permission categories from permission list
 */
function extractPermissionCategories(permissions) {
  const categories = new Set();
  permissions.forEach((perm) => {
    const feature = permissionFeatureMap[perm.name];
    if (feature) {
      categories.add(feature.category);
    }
  });
  return Array.from(categories);
}

/**
 * Find expected categories based on user purpose
 */
function findExpectedCategories(purpose) {
  const purposeLower = purpose.toLowerCase();
  
  // Direct keyword match
  for (const [key, categories] of Object.entries(purposeKeywords)) {
    if (purposeLower.includes(key)) {
      return categories;
    }
  }

  // Fallback: extract keywords
  const expectedCategories = [];
  if (purposeLower.includes('photo') || purposeLower.includes('camera')) {
    expectedCategories.push('camera', 'storage');
  }
  if (purposeLower.includes('message') || purposeLower.includes('sms')) {
    expectedCategories.push('sms', 'contacts', 'network');
  }
  if (purposeLower.includes('location') || purposeLower.includes('map')) {
    expectedCategories.push('location', 'network');
  }
  if (purposeLower.includes('storage') || purposeLower.includes('file')) {
    expectedCategories.push('storage');
  }
  if (purposeLower.includes('audio') || purposeLower.includes('music')) {
    expectedCategories.push('audio', 'storage');
  }
  if (purposeLower.includes('contact')) {
    expectedCategories.push('contacts', 'network');
  }

  return [...new Set(expectedCategories)];
}

module.exports = {
  findMismatches,
  extractPermissionCategories,
  findExpectedCategories,
  permissionFeatureMap,
};
