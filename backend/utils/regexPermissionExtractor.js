/**
 * Regex Permission Extractor
 * Extracts permissions from binary AndroidManifest.xml using regex patterns
 * This is a fallback when XML parsing fails (which happens with binary AXML format)
 */

/**
 * Comprehensive list of 18 global regex patterns for Android permissions
 * These patterns cover all major Android permission categories
 */
const PERMISSION_PATTERNS = [
  // 1. Location permissions
  /android\.permission\.ACCESS_(FINE|COARSE|BACKGROUND)_LOCATION/gi,
  
  // 2. Camera permissions
  /android\.permission\.CAMERA/gi,
  
  // 3. Microphone/Audio permissions
  /android\.permission\.(RECORD_AUDIO|CAPTURE_AUDIO_OUTPUT|MODIFY_AUDIO_SETTINGS)/gi,
  
  // 4. Storage permissions
  /android\.permission\.(READ|WRITE)_EXTERNAL_STORAGE/gi,
  /android\.permission\.(MANAGE_EXTERNAL_STORAGE|ACCESS_MEDIA_LOCATION)/gi,
  
  // 5. Contacts permissions
  /android\.permission\.(READ|WRITE|GET)_CONTACTS/gi,
  
  // 6. Calendar permissions
  /android\.permission\.(READ|WRITE)_CALENDAR/gi,
  
  // 7. SMS/MMS permissions
  /android\.permission\.(READ|SEND|RECEIVE)_SMS/gi,
  /android\.permission\.(READ|WRITE)_MMS/gi,
  
  // 8. Phone/Call permissions
  /android\.permission\.(READ_PHONE_STATE|READ_PHONE_NUMBERS|CALL_PHONE|ANSWER_PHONE_CALLS)/gi,
  /android\.permission\.(READ|WRITE)_CALL_LOG/gi,
  /android\.permission\.(PROCESS_OUTGOING_CALLS|USE_SIP|ADD_VOICEMAIL)/gi,
  
  // 9. Sensors permissions
  /android\.permission\.(BODY_SENSORS|ACTIVITY_RECOGNITION)/gi,
  
  // 10. Network/Internet permissions
  /android\.permission\.(INTERNET|ACCESS_(NETWORK|WIFI)_STATE|CHANGE_(NETWORK|WIFI)_STATE)/gi,
  /android\.permission\.(BLUETOOTH|BLUETOOTH_ADMIN|BLUETOOTH_CONNECT|BLUETOOTH_SCAN|BLUETOOTH_ADVERTISE)/gi,
  /android\.permission\.(NFC|CHANGE_NETWORK_STATE|CHANGE_WIFI_MULTICAST_STATE)/gi,
  
  // 11. Account permissions
  /android\.permission\.(GET_ACCOUNTS|USE_CREDENTIALS|MANAGE_ACCOUNTS|AUTHENTICATE_ACCOUNTS)/gi,
  
  // 12. System permissions
  /android\.permission\.(VIBRATE|WAKE_LOCK|RECEIVE_BOOT_COMPLETED|FOREGROUND_SERVICE)/gi,
  /android\.permission\.(REQUEST_(INSTALL|DELETE)_PACKAGES|SYSTEM_ALERT_WINDOW)/gi,
  /android\.permission\.(WRITE_SETTINGS|EXPAND_STATUS_BAR|FLASHLIGHT)/gi,
  
  // 13. Media permissions
  /android\.permission\.(READ_MEDIA_(IMAGES|VIDEO|AUDIO)|ACCESS_MEDIA_LOCATION)/gi,
  
  // 14. Nearby devices (Android 12+)
  /android\.permission\.NEARBY_(WIFI_DEVICES|DEVICES)/gi,
  
  // 15. Notification permissions (Android 13+)
  /android\.permission\.POST_NOTIFICATIONS/gi,
  
  // 16. Biometric permissions
  /android\.permission\.USE_BIOMETRIC/gi,
  /android\.permission\.USE_FINGERPRINT/gi,
  
  // 17. Package query permissions
  /android\.permission\.QUERY_ALL_PACKAGES/gi,
  
  // 18. Custom/Third-party permissions (com.*, etc.)
  /(?:com|org|net)\.[a-zA-Z0-9_.]+\.permission\.[A-Z_]+/gi,
];

/**
 * Extract permissions from binary manifest buffer using regex patterns
 * 
 * @param {Buffer} manifestBuffer - Binary content of AndroidManifest.xml
 * @returns {Array<string>} Array of unique permission strings found
 */
function extractPermissionsFromBinary(manifestBuffer) {
  try {
    const permissionsFound = new Set();

    // Try multiple encodings for binary AXML
    const encodings = ['utf8', 'latin1', 'binary'];
    
    for (const encoding of encodings) {
      const manifestString = manifestBuffer.toString(encoding);
      
      // Pattern 1: Look for permission strings with null bytes (common in binary XML)
      // Format: a\0n\0d\0r\0o\0i\0d\0.\0p\0e\0r\0m\0i\0s\0s\0i\0o\0n\0.\0PERMISSION_NAME
      const nullBytePattern = /a[\x00]?n[\x00]?d[\x00]?r[\x00]?o[\x00]?i[\x00]?d[\x00]?\.[\x00]?p[\x00]?e[\x00]?r[\x00]?m[\x00]?i[\x00]?s[\x00]?s[\x00]?i[\x00]?o[\x00]?n[\x00]?\.[\x00]?[A-Z_\x00]+/g;
      const nullByteMatches = manifestString.match(nullBytePattern);
      
      if (nullByteMatches) {
        nullByteMatches.forEach(match => {
          const cleaned = match.replace(/\x00/g, '').replace(/\s+/g, '');
          if (cleaned.length > 20 && cleaned.startsWith('android.permission.')) {
            permissionsFound.add(cleaned);
          }
        });
      }

      // Pattern 2: Standard format without null bytes
      const standardPattern = /android\.permission\.[A-Z_]{3,}/g;
      const standardMatches = manifestString.match(standardPattern);
      
      if (standardMatches) {
        standardMatches.forEach(match => {
          const cleaned = match.replace(/\0/g, '').trim();
          if (cleaned) {
            permissionsFound.add(cleaned);
          }
        });
      }

      // Pattern 3: Custom permissions (com.*, org.*, net.*)
      const customPattern = /(?:com|org|net)[\x00]?\.[\x00]?[a-zA-Z0-9_\x00]+\.[\x00]?permission[\x00]?\.[\x00]?[A-Z_\x00]+/g;
      const customMatches = manifestString.match(customPattern);
      
      if (customMatches) {
        customMatches.forEach(match => {
          const cleaned = match.replace(/\x00/g, '').replace(/\s+/g, '');
          if (cleaned.includes('.permission.') && cleaned.length > 15) {
            permissionsFound.add(cleaned);
          }
        });
      }
    }

    // Convert Set to Array and return
    const permissions = Array.from(permissionsFound);
    console.log(`🔍 Regex extraction found ${permissions.length} unique permissions`);
    
    if (permissions.length > 0) {
      console.log(`📋 Permissions: ${permissions.slice(0, 5).join(', ')}${permissions.length > 5 ? '...' : ''}`);
    }
    
    return permissions;
  } catch (error) {
    console.error('Error in regex extraction:', error);
    return [];
  }
}

/**
 * Extract permissions with additional context search
 * Searches for permission declarations in various formats
 * 
 * @param {Buffer} manifestBuffer - Binary content of AndroidManifest.xml
 * @returns {Array<string>} Array of unique permission strings
 */
function extractPermissionsAdvanced(manifestBuffer) {
  const basicPermissions = extractPermissionsFromBinary(manifestBuffer);
  const additionalPermissions = new Set(basicPermissions);
  
  try {
    // Deep search in raw buffer for UTF-16 encoded strings (common in AXML)
    const utf16Pattern = /a\x00n\x00d\x00r\x00o\x00i\x00d\x00\.\x00p\x00e\x00r\x00m\x00i\x00s\x00s\x00i\x00o\x00n\x00\.\x00([A-Z\x00_]+)/g;
    const bufferString = manifestBuffer.toString('binary');
    
    let match;
    while ((match = utf16Pattern.exec(bufferString)) !== null) {
      // Extract the full permission name
      let permName = 'android.permission.';
      let i = match.index + 38; // Position after "android.permission."
      let permPart = '';
      
      // Read permission name (handling UTF-16 encoding)
      while (i < bufferString.length && i < match.index + 200) {
        const char = bufferString.charCodeAt(i);
        if (char >= 65 && char <= 90) { // A-Z
          permPart += bufferString.charAt(i);
        } else if (char === 95) { // underscore
          permPart += '_';
        } else if (char === 0) { // null byte, continue
          // skip
        } else if (permPart.length > 0) {
          break; // End of permission name
        }
        i++;
      }
      
      if (permPart.length >= 3) {
        additionalPermissions.add(permName + permPart);
      }
    }

    // Also search for permission strings in chunks (some APKs store them differently)
    const chunks = bufferString.match(/permission\.[A-Z_]{3,}/g);
    if (chunks) {
      chunks.forEach(chunk => {
        const permName = chunk.replace(/^permission\./, 'android.permission.');
        if (permName.length > 20) {
          additionalPermissions.add(permName);
        }
      });
    }

    // Look for uses-permission tags (even in binary)
    const usesPermPattern = /uses-permission[\s\S]{0,100}android\.permission\.[A-Z_]+/gi;
    const usesPermMatches = bufferString.match(usesPermPattern);
    if (usesPermMatches) {
      usesPermMatches.forEach(match => {
        const permMatch = match.match(/android\.permission\.[A-Z_]+/);
        if (permMatch) {
          additionalPermissions.add(permMatch[0]);
        }
      });
    }

    const finalPermissions = Array.from(additionalPermissions);
    
    if (finalPermissions.length > basicPermissions.length) {
      console.log(`🔍 Advanced extraction found ${finalPermissions.length - basicPermissions.length} additional permissions`);
    }
    
    return finalPermissions;
  } catch (error) {
    console.error('Advanced extraction error:', error);
    return basicPermissions;
  }
}

module.exports = {
  extractPermissionsFromBinary,
  extractPermissionsAdvanced,
  PERMISSION_PATTERNS,
};
