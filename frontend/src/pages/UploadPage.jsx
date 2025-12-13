/**
 * Upload Page - Step 1 of GuardX
 * Users select and upload APK file
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import ApkUpload from '../components/ApkUpload';

function UploadPage({ state }) {
  const navigate = useNavigate();

  const handleUploadSuccess = async (fileId, permissions) => {
    // Store in app state
    state.setFileId(fileId);
    state.setPermissions(permissions);

    // Redirect to permissions page
    setTimeout(() => {
      navigate('/permissions');
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="w-full max-w-5xl relative z-10 mt-24">
        {/* Header */}
        <div className="text-center mb-16 fade-in">
          <h1 className="text-7xl font-extrabold mb-2">
            <span className="neon-glow-text">Guard</span>
            <span className="neon-text-purple">X</span>
          </h1>
          <div className="h-1 w-20 mx-auto bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mt-6 mb-8"></div>
          <h2 className="text-3xl font-bold text-white mb-4">
            AI-Powered APK Security Analysis
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Upload your Android app and get instant security insights powered by advanced AI technology
          </p>
        </div>

        {/* Upload Card */}
        <div className="glass-card p-10 mb-10 slide-in-up hover:shadow-2xl transition-all duration-500">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              📤
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">
                Upload Your App
              </h2>
              <p className="text-gray-400">Supports APK, XAPK, and AAB formats</p>
            </div>
          </div>

          <ApkUpload
            onSuccess={handleUploadSuccess}
          />
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 hover:scale-105 transition-all duration-300 slide-in-left group cursor-pointer">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
              🔍
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Permission Analysis</h3>
            <p className="text-gray-400 leading-relaxed">
              Automatic extraction and categorization of all Android permissions with detailed explanations
            </p>
          </div>

          <div className="glass-card p-8 hover:scale-105 transition-all duration-300 slide-in-up group cursor-pointer" style={{animationDelay: '0.1s'}}>
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
              ⚠️
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Risk Detection</h3>
            <p className="text-gray-400 leading-relaxed">
              Intelligent identification of permission mismatches and potential security threats
            </p>
          </div>

          <div className="glass-card p-8 hover:scale-105 transition-all duration-300 slide-in-right group cursor-pointer" style={{animationDelay: '0.2s'}}>
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
              🤖
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">AI Insights</h3>
            <p className="text-gray-400 leading-relaxed">
              Comprehensive security analysis powered by advanced AI language models
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;
