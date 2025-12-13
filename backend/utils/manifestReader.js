/**
 * Manifest Reader Utility
 * Parse AndroidManifest.xml and extract permission list
 */

const { parseStringPromise } = require('xml2js');
const regexExtractor = require('./regexPermissionExtractor');

/**
 * Read permissions from AndroidManifest.xml content
 * 
 * @param {Buffer|string} manifestContent - XML content of AndroidManifest.xml
 * @returns {Promise<Array>} Array of permission objects
 */
async function readPermissions(manifestContent) {
  try {
    // First, try XML parsing if content is text
    if (typeof manifestContent === 'string') {
      return await parseXmlManifest(manifestContent);
    }

    // If it's a Buffer, try to parse as text first
    if (Buffer.isBuffer(manifestContent)) {
      const textContent = manifestContent.toString('utf8');
      
      // Check if it looks like valid XML (starts with < or <?xml)
      if (textContent.trim().startsWith('<')) {
        try {
          return await parseXmlManifest(textContent);
        } catch (xmlError) {
          console.log('XML parsing failed, falling back to regex extraction');
        }
      }
      
      // Binary AXML format - use regex extraction
      console.log('📊 Binary manifest detected, using regex extraction pipeline');
      return await extractPermissionsWithRegex(manifestContent);
    }

    throw new Error('Invalid manifest content format');
  } catch (error) {
    console.error(`Error reading permissions: ${error.message}`);
    
    // If we have buffer content, try regex as last resort
    if (Buffer.isBuffer(manifestContent)) {
      console.log('⚠️ Attempting regex extraction as final fallback');
      return await extractPermissionsWithRegex(manifestContent);
    }
    
    throw error;
  }
}

/**
 * Parse XML format manifest
 */
async function parseXmlManifest(manifestContent) {
  try {
    const parsed = await parseStringPromise(manifestContent);

    if (!parsed.manifest || !parsed.manifest['uses-permission']) {
      console.log('No uses-permission tags found in XML');
      return [];
    }

    const permissionsXml = parsed.manifest['uses-permission'];
    const permissionsArray = Array.isArray(permissionsXml) ? permissionsXml : [permissionsXml];

    const permissions = permissionsArray.map((perm) => {
      const name = perm['$']['android:name'];
      return {
        name,
        level: classifyPermissionLevel(name),
        description: getPermissionDescription(name),
      };
    });

    console.log(`✓ XML parsing found ${permissions.length} permissions`);
    return permissions;
  } catch (error) {
    throw new Error(`XML parsing failed: ${error.message}`);
  }
}

/**
 * Extract permissions using regex patterns (for binary AXML)
 */
async function extractPermissionsWithRegex(manifestBuffer) {
  try {
    // Use advanced regex extraction with 18 global patterns
    const permissionNames = regexExtractor.extractPermissionsAdvanced(manifestBuffer);
    
    if (permissionNames.length === 0) {
      console.warn('⚠️ No permissions found via regex extraction');
      return [];
    }

    // Convert permission names to permission objects
    const permissions = permissionNames.map(name => ({
      name,
      level: classifyPermissionLevel(name),
      description: getPermissionDescription(name),
    }));

    console.log(`✓ Regex extraction found ${permissions.length} permissions`);
    return permissions;
  } catch (error) {
    console.error('Regex extraction failed:', error);
    return [];
  }
}

/**
 * Classify permission level (normal, dangerous, signature)
 */
function classifyPermissionLevel(permissionName) {
  // Dangerous permissions requiring runtime grant on Android 6+
  const dangerousPermissions = [
    'CAMERA',
    'RECORD_AUDIO',
    'ACCESS_FINE_LOCATION',
    'ACCESS_COARSE_LOCATION',
    'ACCESS_BACKGROUND_LOCATION',
    'READ_CONTACTS',
    'WRITE_CONTACTS',
    'GET_CONTACTS',
    'READ_CALENDAR',
    'WRITE_CALENDAR',
    'READ_SMS',
    'SEND_SMS',
    'RECEIVE_SMS',
    'READ_MMS',
    'RECEIVE_MMS',
    'READ_CALL_LOG',
    'WRITE_CALL_LOG',
    'READ_PHONE_STATE',
    'READ_PHONE_NUMBERS',
    'ANSWER_PHONE_CALLS',
    'READ_EXTERNAL_STORAGE',
    'WRITE_EXTERNAL_STORAGE',
    'ACCESS_MEDIA_LOCATION',
    'ACCEPT_HANDOVER',
    'CALL_PHONE',
    'PROCESS_OUTGOING_CALLS',
    'USE_SIP',
    'BODY_SENSORS',
    'ACTIVITY_RECOGNITION',
    'READ_MEDIA_IMAGES',
    'READ_MEDIA_VIDEO',
    'READ_MEDIA_AUDIO',
    'NEARBY_WIFI_DEVICES',
    'BLUETOOTH_CONNECT',
    'BLUETOOTH_SCAN',
    'BLUETOOTH_ADVERTISE',
    'POST_NOTIFICATIONS',
    'USE_BIOMETRIC',
    'USE_FINGERPRINT',
  ];

  const dangerous = dangerousPermissions.some(p => permissionName.includes(p));
  if (dangerous) return 'dangerous';

  // Signature/privileged permissions
  const signaturePermissions = [
    'BIND_',
    'MANAGE_',
    'INSTALL_',
    'DELETE_',
    'SYSTEM_ALERT_WINDOW',
    'WRITE_SETTINGS',
    'QUERY_ALL_PACKAGES',
    'REQUEST_INSTALL_PACKAGES',
    'REQUEST_DELETE_PACKAGES',
  ];

  const signature = signaturePermissions.some(p => permissionName.includes(p));
  if (signature) return 'signature';

  return 'normal';
}

/**
 * Get human-readable description for permission
 */
function getPermissionDescription(permissionName) {
  const descriptions = {
    // Location
    'android.permission.ACCESS_FINE_LOCATION': 'Precise location (GPS)',
    'android.permission.ACCESS_COARSE_LOCATION': 'Approximate location',
    'android.permission.ACCESS_BACKGROUND_LOCATION': 'Background location access',
    
    // Camera
    'android.permission.CAMERA': 'Use device camera',
    
    // Audio/Microphone
    'android.permission.RECORD_AUDIO': 'Record audio',
    'android.permission.MODIFY_AUDIO_SETTINGS': 'Modify audio settings',
    'android.permission.CAPTURE_AUDIO_OUTPUT': 'Capture audio output',
    
    // Storage
    'android.permission.READ_EXTERNAL_STORAGE': 'Read files on device',
    'android.permission.WRITE_EXTERNAL_STORAGE': 'Write files on device',
    'android.permission.MANAGE_EXTERNAL_STORAGE': 'Manage all files',
    'android.permission.ACCESS_MEDIA_LOCATION': 'Access media location metadata',
    
    // Contacts
    'android.permission.READ_CONTACTS': 'Read contact list',
    'android.permission.WRITE_CONTACTS': 'Modify contact list',
    'android.permission.GET_CONTACTS': 'Get contacts',
    
    // Calendar
    'android.permission.READ_CALENDAR': 'Read calendar',
    'android.permission.WRITE_CALENDAR': 'Modify calendar',
    
    // SMS
    'android.permission.READ_SMS': 'Read text messages',
    'android.permission.SEND_SMS': 'Send text messages',
    'android.permission.RECEIVE_SMS': 'Receive text messages',
    
    // Phone/Calls
    'android.permission.READ_CALL_LOG': 'Read call history',
    'android.permission.WRITE_CALL_LOG': 'Modify call history',
    'android.permission.READ_PHONE_STATE': 'Read phone state',
    'android.permission.READ_PHONE_NUMBERS': 'Read phone numbers',
    'android.permission.CALL_PHONE': 'Make phone calls',
    'android.permission.ANSWER_PHONE_CALLS': 'Answer phone calls',
    'android.permission.PROCESS_OUTGOING_CALLS': 'Process outgoing calls',
    'android.permission.USE_SIP': 'Use SIP service',
    'android.permission.ADD_VOICEMAIL': 'Add voicemail',
    
    // Sensors
    'android.permission.BODY_SENSORS': 'Access body sensors',
    'android.permission.ACTIVITY_RECOGNITION': 'Recognize physical activity',
    
    // Network/Internet
    'android.permission.INTERNET': 'Access internet',
    'android.permission.ACCESS_NETWORK_STATE': 'View network connections',
    'android.permission.ACCESS_WIFI_STATE': 'View Wi-Fi connections',
    'android.permission.CHANGE_NETWORK_STATE': 'Change network connectivity',
    'android.permission.CHANGE_WIFI_STATE': 'Change Wi-Fi connectivity',
    'android.permission.BLUETOOTH': 'Pair with Bluetooth devices',
    'android.permission.BLUETOOTH_ADMIN': 'Bluetooth settings',
    'android.permission.BLUETOOTH_CONNECT': 'Connect to Bluetooth devices',
    'android.permission.BLUETOOTH_SCAN': 'Scan for Bluetooth devices',
    'android.permission.BLUETOOTH_ADVERTISE': 'Advertise to Bluetooth devices',
    'android.permission.NFC': 'Control Near Field Communication',
    
    // Accounts
    'android.permission.GET_ACCOUNTS': 'Find accounts on device',
    'android.permission.USE_CREDENTIALS': 'Use accounts',
    'android.permission.MANAGE_ACCOUNTS': 'Add or remove accounts',
    'android.permission.AUTHENTICATE_ACCOUNTS': 'Authenticate accounts',
    
    // System
    'android.permission.VIBRATE': 'Control vibration',
    'android.permission.WAKE_LOCK': 'Prevent phone from sleeping',
    'android.permission.RECEIVE_BOOT_COMPLETED': 'Run at startup',
    'android.permission.FOREGROUND_SERVICE': 'Run foreground service',
    'android.permission.REQUEST_INSTALL_PACKAGES': 'Install applications',
    'android.permission.REQUEST_DELETE_PACKAGES': 'Delete packages',
    'android.permission.SYSTEM_ALERT_WINDOW': 'Display over other apps',
    'android.permission.WRITE_SETTINGS': 'Modify system settings',
    
    // Media
    'android.permission.READ_MEDIA_IMAGES': 'Read images from storage',
    'android.permission.READ_MEDIA_VIDEO': 'Read videos from storage',
    'android.permission.READ_MEDIA_AUDIO': 'Read audio from storage',
    
    // Nearby devices
    'android.permission.NEARBY_WIFI_DEVICES': 'Find nearby Wi-Fi devices',
    'android.permission.NEARBY_DEVICES': 'Find nearby devices',
    
    // Notifications
    'android.permission.POST_NOTIFICATIONS': 'Send notifications',
    
    // Biometric
    'android.permission.USE_BIOMETRIC': 'Use biometric hardware',
    'android.permission.USE_FINGERPRINT': 'Use fingerprint hardware',
    
    // Package query
    'android.permission.QUERY_ALL_PACKAGES': 'Query all packages',
  };

  return descriptions[permissionName] || permissionName.split('.').pop().replace(/_/g, ' ').toLowerCase();
}

module.exports = {
  readPermissions,
  classifyPermissionLevel,
  getPermissionDescription,
};
