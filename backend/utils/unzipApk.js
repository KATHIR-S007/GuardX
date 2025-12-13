/**
 * Unzip APK/XAPK/AAB Utility
 * Extract manifest from APK, XAPK, or AAB file (all are ZIP archives)
 */

const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');

/**
 * Extract AndroidManifest.xml from APK, XAPK, or AAB
 * - XAPK files contain one or more APK files inside
 * - AAB (Android App Bundle) contains base module with manifest
 * 
 * @param {string} filePath - Path to APK, XAPK, or AAB file
 * @returns {Promise<Buffer|string>} Content of AndroidManifest.xml (Buffer for binary, string for text)
 */
async function extractManifest(filePath) {
  return new Promise((resolve, reject) => {
    try {
      const zip = new AdmZip(filePath);
      const entries = zip.getEntries();
      
      // Check if it's an AAB (Android App Bundle)
      // AAB contains: base/manifest/AndroidManifest.xml
      const aabManifestEntry = entries.find(entry => 
        entry.entryName === 'base/manifest/AndroidManifest.xml' ||
        entry.entryName === 'base/AndroidManifest.xml'
      );
      
      if (aabManifestEntry) {
        // AAB file detected
        console.log(`📦 AAB (Android App Bundle) detected, extracting manifest from: ${aabManifestEntry.entryName}`);
        const manifestBuffer = aabManifestEntry.getData();
        
        if (!manifestBuffer || manifestBuffer.length === 0) {
          return reject(new Error('AndroidManifest.xml is empty in AAB'));
        }
        
        return resolve(manifestBuffer);
      }
      
      // Check if it's an XAPK (contains .apk files inside)
      const apkEntry = entries.find(entry => entry.entryName.endsWith('.apk') && !entry.isDirectory);
      
      if (apkEntry) {
        // XAPK file - extract the main APK and get its manifest
        console.log(`📦 XAPK detected, extracting manifest from: ${apkEntry.entryName}`);
        const apkBuffer = apkEntry.getData();
        const apkZip = new AdmZip(apkBuffer);
        const manifestEntry = apkZip.getEntry('AndroidManifest.xml');
        
        if (!manifestEntry) {
          return reject(new Error('AndroidManifest.xml not found in XAPK\'s APK'));
        }
        
        const manifestBuffer = manifestEntry.getData();
        
        if (!manifestBuffer || manifestBuffer.length === 0) {
          return reject(new Error('AndroidManifest.xml is empty'));
        }
        
        resolve(manifestBuffer);
      } else {
        // Regular APK file
        const manifestEntry = zip.getEntry('AndroidManifest.xml');

        if (!manifestEntry) {
          return reject(new Error('AndroidManifest.xml not found in APK'));
        }

        // Read as buffer to handle both text and binary formats
        const manifestBuffer = manifestEntry.getData();
        
        if (!manifestBuffer || manifestBuffer.length === 0) {
          return reject(new Error('AndroidManifest.xml is empty'));
        }

        resolve(manifestBuffer);
      }
    } catch (error) {
      reject(new Error(`Failed to extract manifest: ${error.message}`));
    }
  });
}

module.exports = {
  extractManifest,
};
