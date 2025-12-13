/**
 * APK Upload Component
 * File picker and upload handler
 */

import React, { useRef, useState } from 'react';
import { uploadApk } from '../api/api';

function ApkUpload({ onSuccess, onLoading }) {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.apk') && !file.name.endsWith('.xapk') && !file.name.endsWith('.aab')) {
        setError('Please select a valid APK, XAPK, or AAB file');
        return;
      }
      setSelectedFile(file);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select an APK, XAPK, or AAB file');
      return;
    }

    setUploading(true);
    onLoading?.(true);
    setError(null);

    try {
      const { fileId, permissions } = await uploadApk(selectedFile);
      setProgress(100);

      // Call success callback
      onSuccess?.(fileId, permissions);
    } catch (err) {
      setError(err.message || 'Upload failed');
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
      onLoading?.(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* File Input */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="relative border-3 border-dashed border-cyan-500 border-opacity-40 rounded-2xl p-12 text-center cursor-pointer hover:border-opacity-80 hover:bg-cyan-500 hover:bg-opacity-5 transition-all duration-300 group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".apk,.xapk,.aab"
          onChange={handleFileSelect}
          className="hidden"
        />

        {selectedFile ? (
          <div className="space-y-4">
            <div className="inline-block p-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-3xl shadow-2xl group-hover:scale-110 transition-transform">
              <div className="text-5xl">📦</div>
            </div>
            <div>
              <div className="font-bold text-2xl text-cyan-400 mb-2">{selectedFile.name}</div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-full border border-cyan-500 border-opacity-30">
                <span className="text-cyan-400 font-semibold">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
            </div>
            <div className="text-sm text-gray-400 font-medium pt-4">Click to change file</div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="inline-block p-8 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-3xl shadow-2xl group-hover:scale-110 transition-transform">
              <div className="text-6xl animate-bounce">📤</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-2">Drop your APK here</div>
              <div className="text-lg text-gray-400">or click to browse</div>
            </div>
            <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
              <span className="px-4 py-2 bg-slate-800 rounded-full border border-gray-700">.APK</span>
              <span className="px-4 py-2 bg-slate-800 rounded-full border border-gray-700">.XAPK</span>
              <span className="px-4 py-2 bg-slate-800 rounded-full border border-gray-700">.AAB</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {uploading && progress > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 font-medium">Uploading...</span>
            <span className="text-cyan-400 font-bold">{progress}%</span>
          </div>
          <div className="relative w-full bg-slate-800 rounded-full h-4 overflow-hidden border border-cyan-500 border-opacity-30">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 rounded-full shadow-lg shadow-cyan-500/50"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 shimmer"></div>
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="p-5 bg-red-500 bg-opacity-20 border-2 border-red-500 border-opacity-50 rounded-xl flex items-center gap-4 animate-pulse">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
            ⚠️
          </div>
          <div>
            <div className="font-bold text-red-400 mb-1">Upload Error</div>
            <div className="text-red-300 text-sm">{error}</div>
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!selectedFile || uploading}
        className="relative w-full px-8 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-bold text-lg text-white hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 overflow-hidden group"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          {uploading ? (
            <>
              <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing {progress}%</span>
            </>
          ) : (
            <>
              <span>🚀</span>
              <span>Start Analysis</span>
              <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
            </>
          )}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12"></div>
      </button>
    </div>
  );
}

export default ApkUpload;
