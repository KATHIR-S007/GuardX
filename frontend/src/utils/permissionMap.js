/**
 * Permission Map Utility
 * Mapping of Android permissions to human-readable descriptions and categories
 */

export const PERMISSION_MAP = {
  'android.permission.ACCESS_FINE_LOCATION': {
    feature: 'GPS Location',
    description: 'Access precise location via GPS',
    category: 'location',
    risk: 'high',
  },
  'android.permission.ACCESS_COARSE_LOCATION': {
    feature: 'Network Location',
    description: 'Access approximate location via cellular network',
    category: 'location',
    risk: 'medium',
  },
  'android.permission.CAMERA': {
    feature: 'Camera',
    description: 'Take photos and record videos',
    category: 'camera',
    risk: 'high',
  },
  'android.permission.RECORD_AUDIO': {
    feature: 'Microphone',
    description: 'Record audio from device microphone',
    category: 'audio',
    risk: 'high',
  },
  'android.permission.READ_CONTACTS': {
    feature: 'Read Contacts',
    description: 'Access your contact list',
    category: 'contacts',
    risk: 'high',
  },
  'android.permission.WRITE_CONTACTS': {
    feature: 'Write Contacts',
    description: 'Modify your contact list',
    category: 'contacts',
    risk: 'high',
  },
  'android.permission.READ_CALENDAR': {
    feature: 'Read Calendar',
    description: 'Access your calendar events',
    category: 'calendar',
    risk: 'high',
  },
  'android.permission.WRITE_CALENDAR': {
    feature: 'Write Calendar',
    description: 'Create or modify calendar events',
    category: 'calendar',
    risk: 'high',
  },
  'android.permission.READ_SMS': {
    feature: 'Read SMS',
    description: 'Read your text messages',
    category: 'sms',
    risk: 'critical',
  },
  'android.permission.SEND_SMS': {
    feature: 'Send SMS',
    description: 'Send text messages',
    category: 'sms',
    risk: 'critical',
  },
  'android.permission.READ_CALL_LOG': {
    feature: 'Read Call History',
    description: 'Access your call history',
    category: 'calls',
    risk: 'high',
  },
  'android.permission.INTERNET': {
    feature: 'Internet Access',
    description: 'Connect to the internet',
    category: 'network',
    risk: 'medium',
  },
  'android.permission.READ_EXTERNAL_STORAGE': {
    feature: 'Read Files',
    description: 'Read files from device storage',
    category: 'storage',
    risk: 'medium',
  },
  'android.permission.WRITE_EXTERNAL_STORAGE': {
    feature: 'Write Files',
    description: 'Write and modify files on device storage',
    category: 'storage',
    risk: 'medium',
  },
};

export const RISK_COLORS = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
  critical: '#7c2d12',
};

export default PERMISSION_MAP;
