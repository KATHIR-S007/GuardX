/**
 * APK Parser Service
 * Extracts permissions from APK AndroidManifest.xml
 * Strategy: Check if manifest is binary, use parser if yes, regex fallback if no
 */

const ApkReader = require('adbkit-apkreader');
const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');
const unzipApk = require('../utils/unzipApk');
const manifestReader = require('../utils/manifestReader');

/**
 * Check if manifest content is binary AXML format
 * @param {Buffer} buffer - Manifest content buffer
 * @returns {boolean} True if binary AXML
 */
function isBinaryManifest(buffer) {
  // Binary AXML files start with specific magic bytes
  // AXML format starts with 0x03000800 (little endian: 00 08 00 03)
  if (buffer.length < 4) return false;
  
  const magicBytes = buffer.readUInt32LE(0);
  const isBinary = magicBytes === 0x00080003 || magicBytes === 0x00080008;
  
  console.log(`📊 Manifest format check: ${isBinary ? 'Binary AXML' : 'Plain XML or compressed'}`);
  return isBinary;
}

/**
 * Get the actual APK file path (handles XAPK/AAB extraction)
 * @param {string} filePath - Original file path
 * @returns {Promise<{apkPath: string, isTemp: boolean}>}
 */
async function getApkPath(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.xapk') {
    // Extract the largest APK from XAPK (most likely the main APK)
    const zip = new AdmZip(filePath);
    const entries = zip.getEntries();
    const apkEntries = entries.filter(entry => entry.entryName.endsWith('.apk') && !entry.isDirectory);
    if (!apkEntries.length) {
      throw new Error('No APK file found inside XAPK');
    }
    // Select the largest APK file
    const largestApkEntry = apkEntries.reduce((prev, curr) => {
      return (curr.header.size > prev.header.size) ? curr : prev;
    });
    console.log(`📦 XAPK detected, extracting largest APK: ${largestApkEntry.entryName} (${(largestApkEntry.header.size / 1024 / 1024).toFixed(2)} MB)`);
    // Extract APK to temp location
    const tempApkPath = path.join(path.dirname(filePath), `temp_${Date.now()}.apk`);
    const apkBuffer = largestApkEntry.getData();
    fs.writeFileSync(tempApkPath, apkBuffer);
    return { apkPath: tempApkPath, isTemp: true };
  }
  
  if (ext === '.aab') {
    // AAB files are already ZIP archives, can be read directly by parser
    console.log(`📦 AAB (Android App Bundle) detected`);
    return { apkPath: filePath, isTemp: false };
  }
  
  return { apkPath: filePath, isTemp: false };
}

/**
 * Parse APK file and extract permissions
 * Primary: adbkit-apkreader for binary AXML manifests
 * Fallback: regex extraction for non-binary or parser failures
 * 
 * @param {string} filePath - Path to APK file
 * @returns {Promise<Array>} Array of permission objects
 */
async function parseApk(filePath) {
  let tempApkPath = null;
  
  try {
    console.log(`📂 Extracting APK: ${filePath}`);

    // Step 1: Get actual APK path (extract from XAPK if needed)
    const { apkPath, isTemp } = await getApkPath(filePath);
    if (isTemp) tempApkPath = apkPath;

    // Step 2: Extract manifest to check if it's binary
    let manifestContent;
    try {
      manifestContent = await unzipApk.extractManifest(filePath);
    } catch (extractError) {
      console.log(`⚠️ Failed to extract manifest: ${extractError.message}`);
      throw new Error('Could not extract AndroidManifest.xml from APK');
    }

    // Step 3: Check if manifest is binary AXML
    const isBinary = isBinaryManifest(manifestContent);

    if (isBinary) {
      // Binary manifest detected - use adbkit-apkreader
      console.log('🔧 Binary AXML detected, using adbkit-apkreader...');
      
      try {
        const reader = await ApkReader.open(apkPath);
        const manifest = await reader.readManifest();
        
        console.log(`📱 APK Info:`, {
          package: manifest.package,
          versionName: manifest.versionName,
          versionCode: manifest.versionCode,
        });
        
        // Extract permissions from manifest
        const usesPermissions = manifest.usesPermissions || [];
        
        if (usesPermissions.length > 0) {
          console.log(`✓ Binary parser found ${usesPermissions.length} permissions`);
          
          // Convert to our format
          const permissions = usesPermissions.map(perm => {
            const permName = typeof perm === 'string' ? perm : perm.name || perm;
            return {
              name: permName,
              level: manifestReader.classifyPermissionLevel(permName),
              description: manifestReader.getPermissionDescription(permName),
            };
          });

          console.log(`✓ Successfully extracted ${permissions.length} permissions via binary parser`);
          
          // Cleanup temp file
          if (tempApkPath && fs.existsSync(tempApkPath)) {
            fs.unlinkSync(tempApkPath);
          }
          
          return permissions;
        } else {
          console.log('⚠️ Binary parser returned no permissions, using regex fallback');
        }
      } catch (parserError) {
        console.log(`⚠️ Binary parser failed: ${parserError.message}`);
        console.log('Falling back to regex extraction...');
      }
    } else {
      console.log('📄 Non-binary manifest detected, skipping parser');
    }

    // Step 4: Fallback - Your existing regex extraction (untouched)
    console.log('🔄 Using regex fallback extraction...');
    const permissions = await manifestReader.readPermissions(manifestContent);

    console.log(`✓ Regex fallback found ${permissions.length} permissions`);

    if (permissions.length === 0) {
      console.warn('⚠️ No permissions found in APK manifest - APK may not declare permissions or parsing failed');
    }

    // Cleanup temp file
    if (tempApkPath && fs.existsSync(tempApkPath)) {
      fs.unlinkSync(tempApkPath);
    }

    return permissions;
  } catch (error) {
    // Cleanup temp file on error
    if (tempApkPath && fs.existsSync(tempApkPath)) {
      try {
        fs.unlinkSync(tempApkPath);
      } catch (cleanupError) {
        console.error('Failed to cleanup temp file:', cleanupError);
      }
    }
    
    console.error('Error parsing APK:', error);
    throw new Error(`Failed to parse APK: ${error.message}`);
  }
}

module.exports = {
  parseApk,
};
