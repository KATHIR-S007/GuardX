/**
 * Result Page - Step 5 of GuardX
 * Final security analysis results with score and recommendations
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScoreGauge from '../components/ScoreGauge';
import NeonButton from '../components/NeonButton';

function ResultPage({ state }) {
  const navigate = useNavigate();
  const result = state.analysisResult;
  const [showFullReport, setShowFullReport] = useState(false);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="w-16 h-16 mx-auto mb-4 border-4 border-neon-blue border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400">Loading results...</p>
          </div>
        </div>
      </div>
    );
  }

  const handleRestart = () => {
    state.setFileId(null);
    state.setPermissions([]);
    state.setPurpose('');
    state.setJobId(null);
    state.setAnalysisResult(null);
    navigate('/');
  };

  const dangerousPerms = result.permissions?.filter(p => p.level === 'dangerous').length || 0;
  const normalPerms = result.permissions?.filter(p => p.level === 'normal').length || 0;
  const signaturePerms = result.permissions?.filter(p => p.level === 'signature').length || 0;

  // Calculate score based on dangerous permissions percentage
  const totalPermissions = result.permissions?.length || 1; // Avoid division by zero
  const dangerousPercentage = (dangerousPerms / totalPermissions) * 100;
  
  // Convert to 0-100 risk score (higher percentage = higher score)
  const calculatedScore = Math.min(100, Math.round(dangerousPercentage));
  
  // Use calculated score if backend didn't provide one, otherwise use backend score
  const finalScore = result.score !== undefined ? result.score : calculatedScore;

  const getRiskLevel = (score) => {
    if (score <= 20) return { text: 'Low Risk', color: 'text-green-400', bg: 'bg-green-500', icon: '✓' };
    if (score <= 40) return { text: 'Moderate Risk', color: 'text-yellow-400', bg: 'bg-yellow-500', icon: '⚠' };
    if (score <= 60) return { text: 'High Risk', color: 'text-orange-400', bg: 'bg-orange-500', icon: '!' };
    return { text: 'Critical Risk', color: 'text-red-400', bg: 'bg-red-500', icon: '✕' };
  };

  const riskLevel = getRiskLevel(finalScore);

  return (
    <div className="min-h-screen p-4 pt-20">
      <div className="max-w-7xl mx-auto mt-8">
        {/* Header Section */}
        <div className="text-center mb-16 fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple mb-6 shadow-2xl shadow-neon-blue/30">
            <span className="text-5xl">🛡️</span>
          </div>
          <h1 className="text-6xl font-bold mb-4">
            <span className="neon-glow-text">Analysis Complete</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Security assessment for <span className="text-neon-blue font-semibold">{result.purpose}</span>
          </p>
        </div>

        {/* Main Results Section - Enhanced Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column - Score & Stats */}
          <div className="space-y-6">
            {/* Score Card - Enhanced */}
            <div className="glass-card p-8 slide-in-up">
              <div className="flex flex-col items-center w-full max-w-md mx-auto gap-2">
                <h2 className="text-2xl font-bold mb-8 text-neon-blue neon-glow-text text-center">
                  Security Risk Assessment
                </h2>
                {/* Score Gauge */}
                <div className="relative mb-4">
                  <ScoreGauge score={finalScore} />
                  <div className="absolute top-2 right-2 flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full font-semibold text-xs shadow-lg border ${riskLevel.color} ${riskLevel.bg} bg-opacity-30 border-opacity-40`}>{riskLevel.text}</span>
                  </div>
                </div>
                {/* Animated glow for critical/high risk */}
                {finalScore > 40 && (
                  <div className="w-full flex justify-center mb-2">
                    <span className="animate-pulse text-red-400 text-lg font-bold flex items-center gap-2 text-center">
                      {riskLevel.icon} {finalScore > 60 ? 'Critical' : 'High'} Risk Detected
                    </span>
                  </div>
                )}
                {/* Short Explanation */}
                <div className="mt-2 w-full flex justify-center">
                  <p className="text-base text-gray-300 font-medium text-center max-w-xs">
                    {finalScore <= 20 && 'This app is considered safe. Permissions align with its purpose.'}
                    {finalScore > 20 && finalScore <= 40 && 'Some permissions may be unnecessary. Review before installing.'}
                    {finalScore > 40 && finalScore <= 60 && 'Several permissions are not expected for this app type. Be cautious.'}
                    {finalScore > 60 && 'Severe permission mismatches detected. Installation is not recommended.'}
                  </p>
                </div>
                {/* Permission Stats */}
                <div className="mt-6 w-full pt-6 border-t border-gray-700">
                  <div className="flex flex-row gap-4 justify-center items-stretch">
                    <div className="flex-1 bg-dark-card bg-opacity-50 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-3xl font-bold text-red-400">{dangerousPerms}</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wide mt-1">Dangerous</div>
                    </div>
                    <div className="flex-1 bg-dark-card bg-opacity-50 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-3xl font-bold text-blue-400">{totalPermissions}</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wide mt-1">Total</div>
                    </div>
                  </div>
                  <div className="mt-4 w-full flex justify-center">
                    <div className="text-sm text-gray-500 text-center">
                      {((dangerousPerms / totalPermissions) * 100).toFixed(1)}% dangerous permissions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - AI Analysis */}
          <div className="space-y-6">
            {/* AI Analysis Card - Enhanced */}
            <div className="glass-card p-8 slide-in-up h-full flex flex-col" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple via-pink-500 to-neon-blue flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🤖</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neon-purple neon-glow-text">AI Security Analysis</h2>
                  <p className="text-xs text-gray-500">Powered by Groq AI</p>
                </div>
              </div>
              
              {/* Analysis Content */}
              <div className="flex-1 bg-gradient-to-br from-dark-card via-dark-bg to-dark-card bg-opacity-70 rounded-xl p-6 border border-neon-purple border-opacity-30 shadow-inner">
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-200 leading-relaxed whitespace-pre-line text-base">
                    {result.analysis || 'Generating analysis...'}
                  </p>
                </div>
              </div>

              {/* Suspicious Permissions Alert */}
              {result.mismatches?.suspicious && result.mismatches.suspicious.length > 0 && (
                <div className="mt-6 p-5 bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500 border-opacity-30 rounded-xl shadow-lg">
                  <h3 className="font-bold text-red-400 mb-4 flex items-center gap-2 text-lg">
                    <span className="text-2xl">⚠️</span>
                    Suspicious Permissions Detected
                  </h3>
                  <ul className="space-y-3">
                    {result.mismatches.suspicious.slice(0, 3).map((m, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <span className="text-red-400 mt-1 flex-shrink-0">●</span>
                        <div>
                          <span className="text-red-300 font-semibold">{m.feature}</span>
                          <p className="text-gray-400 mt-1">{m.reason}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {result.mismatches.suspicious.length > 3 && (
                    <button 
                      onClick={() => setShowFullReport(true)}
                      className="mt-4 text-red-400 text-sm hover:text-red-300 font-semibold flex items-center gap-1"
                    >
                      View all {result.mismatches.suspicious.length} suspicious items →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Permission Breakdown - Enhanced */}
        <div className="glass-card p-8 mb-8 slide-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-8 text-neon-blue neon-glow-text flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Permission Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Dangerous Permissions */}
            <div className="relative group overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-pink-500 to-red-600 opacity-20 group-hover:opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-dark-card bg-opacity-60 backdrop-blur-sm border-2 border-red-500 border-opacity-40 rounded-xl p-8 text-center hover:border-opacity-70 hover:shadow-xl hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-1">
                <div className="mb-4">
                  <span className="text-5xl">⚠️</span>
                </div>
                <div className="text-6xl font-black text-red-400 mb-3 tracking-tight">
                  {dangerousPerms}
                </div>
                <div className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-2">Dangerous</div>
                <div className="text-xs text-gray-500 leading-relaxed">Require user consent</div>
                {dangerousPerms > 0 && (
                  <div className="mt-4 pt-4 border-t border-red-500/20">
                    <div className="text-xs text-red-300 font-semibold">
                      {((dangerousPerms / totalPermissions) * 100).toFixed(0)}% of total
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Normal Permissions */}
            <div className="relative group overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 opacity-20 group-hover:opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-dark-card bg-opacity-60 backdrop-blur-sm border-2 border-blue-500 border-opacity-40 rounded-xl p-8 text-center hover:border-opacity-70 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-1">
                <div className="mb-4">
                  <span className="text-5xl">✓</span>
                </div>
                <div className="text-6xl font-black text-blue-400 mb-3 tracking-tight">
                  {normalPerms}
                </div>
                <div className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-2">Normal</div>
                <div className="text-xs text-gray-500 leading-relaxed">Granted automatically</div>
                {normalPerms > 0 && (
                  <div className="mt-4 pt-4 border-t border-blue-500/20">
                    <div className="text-xs text-blue-300 font-semibold">
                      {((normalPerms / totalPermissions) * 100).toFixed(0)}% of total
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Signature Permissions */}
            <div className="relative group overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-indigo-500 to-purple-600 opacity-20 group-hover:opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-dark-card bg-opacity-60 backdrop-blur-sm border-2 border-purple-500 border-opacity-40 rounded-xl p-8 text-center hover:border-opacity-70 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-1">
                <div className="mb-4">
                  <span className="text-5xl">🔒</span>
                </div>
                <div className="text-6xl font-black text-purple-400 mb-3 tracking-tight">
                  {signaturePerms}
                </div>
                <div className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-2">Signature</div>
                <div className="text-xs text-gray-500 leading-relaxed">System-level access</div>
                {signaturePerms > 0 && (
                  <div className="mt-4 pt-4 border-t border-purple-500/20">
                    <div className="text-xs text-purple-300 font-semibold">
                      {((signaturePerms / totalPermissions) * 100).toFixed(0)}% of total
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations - Enhanced */}
        <div className="glass-card-dark p-8 mb-8 slide-in-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-2xl font-bold mb-8 text-neon-blue neon-glow-text flex items-center gap-3">
            <span className="text-3xl">💡</span>
            Security Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {finalScore >= 60 ? (
              <>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-xl border-l-4 border-red-500 shadow-lg hover:shadow-red-500/20 transition-all duration-300 group">
                  <span className="text-red-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✗</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Consider searching for an alternative app with fewer permissions</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-xl border-l-4 border-red-500 shadow-lg hover:shadow-red-500/20 transition-all duration-300 group">
                  <span className="text-red-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✗</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">If you must install, grant permissions very selectively</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-xl border-l-4 border-red-500 shadow-lg hover:shadow-red-500/20 transition-all duration-300 group">
                  <span className="text-red-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✗</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Review what data the app can access regularly</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-xl border-l-4 border-red-500 shadow-lg hover:shadow-red-500/20 transition-all duration-300 group">
                  <span className="text-red-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✗</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Check app developer reputation and reviews</p>
                  </div>
                </div>
              </>
            ) : finalScore >= 40 ? (
              <>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border-l-4 border-yellow-500 shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group">
                  <span className="text-yellow-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">⚠</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Review non-essential permissions before granting</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border-l-4 border-yellow-500 shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group">
                  <span className="text-yellow-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">⚠</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Disable location/camera access if app doesn't need them</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border-l-4 border-yellow-500 shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group">
                  <span className="text-yellow-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">⚠</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Check the app's privacy policy carefully</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border-l-4 border-yellow-500 shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group">
                  <span className="text-yellow-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">⚠</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Monitor app behavior after installation</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-all duration-300 group">
                  <span className="text-green-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✓</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Safe to install - permissions align well with app purpose</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-all duration-300 group">
                  <span className="text-green-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✓</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Grant permissions as prompted during setup</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-all duration-300 group">
                  <span className="text-green-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✓</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Keep the app updated for security patches</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-all duration-300 group">
                  <span className="text-green-400 text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">✓</span>
                  <div>
                    <p className="text-gray-200 text-sm leading-relaxed font-medium">Low privacy risk based on requested permissions</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons - Enhanced */}
        <div className="flex flex-col sm:flex-row gap-6 mb-12 slide-in-up justify-center items-stretch max-w-4xl mx-auto" style={{ animationDelay: '0.4s' }}>
          <div className="flex-1 min-w-[280px]">
            <NeonButton className="w-full py-5" onClick={handleRestart}>
              <span className="flex items-center justify-center gap-3 text-lg font-semibold">
                <span className="text-2xl">🔄</span>
                Analyze Another APK
              </span>
            </NeonButton>
          </div>
          <div className="flex-1 min-w-[280px]">
            <NeonButton variant="secondary" className="w-full py-5" onClick={() => setShowFullReport(true)}>
              <span className="flex items-center justify-center gap-3 text-lg font-semibold">
                <span className="text-2xl">📋</span>
                View Full Report
              </span>
            </NeonButton>
          </div>
        </div>

        {/* Full Report Modal */}
        {showFullReport && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50 backdrop-blur-sm" onClick={() => setShowFullReport(false)}>
            <div className="glass-card max-w-5xl w-full max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-dark-bg bg-opacity-95 backdrop-blur-sm p-6 border-b border-neon-blue border-opacity-20 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-neon-blue flex items-center gap-3">
                    <span className="text-3xl">📄</span>
                    Full Security Report
                  </h2>
                  <button
                    onClick={() => setShowFullReport(false)}
                    className="w-10 h-10 rounded-full bg-neon-blue bg-opacity-20 hover:bg-opacity-30 text-neon-blue border border-neon-blue border-opacity-30 flex items-center justify-center transition-all"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Score Summary */}
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-lg border border-neon-blue border-opacity-20">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Risk Assessment</div>
                    <div className="text-3xl font-bold">{riskLevel.icon} {riskLevel.text}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400 mb-1">Risk Score</div>
                    <div className={`text-5xl font-bold ${riskLevel.color}`}>{finalScore}<span className="text-2xl">/100</span></div>
                  </div>
                </div>

                {/* AI Analysis Section */}
                <div>
                  <h3 className="text-xl font-semibold text-neon-purple mb-4 flex items-center gap-2">
                    <span className="text-2xl">🤖</span>
                    AI Security Analysis
                  </h3>
                  <div className="bg-dark-card bg-opacity-50 rounded-lg p-6 border border-neon-purple border-opacity-20">
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {result.analysis || 'No analysis available'}
                    </p>
                  </div>
                </div>

                {/* Suspicious Permissions */}
                {result.mismatches?.suspicious && result.mismatches.suspicious.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-4 flex items-center gap-2">
                      <span className="text-2xl">⚠️</span>
                      Suspicious Findings ({result.mismatches.suspicious.length})
                    </h3>
                    <div className="space-y-3">
                      {result.mismatches.suspicious.map((m, i) => (
                        <div key={i} className="p-4 bg-red-500 bg-opacity-10 border-l-4 border-red-500 rounded-r-lg">
                          <div className="font-semibold text-red-300">{m.feature}</div>
                          <div className="text-sm text-gray-400 mt-1">{m.reason}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Permissions List */}
                <div>
                  <h3 className="text-xl font-semibold text-neon-blue mb-4 flex items-center gap-2">
                    <span className="text-2xl">🔐</span>
                    All Permissions ({result.permissions?.length || 0})
                  </h3>
                  <div className="bg-dark-card bg-opacity-50 rounded-lg p-6 border border-neon-blue border-opacity-20 max-h-96 overflow-y-auto">
                    {result.permissions && result.permissions.length > 0 ? (
                      <div className="space-y-2">
                        {result.permissions.map((p, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 bg-dark-bg bg-opacity-50 rounded hover:bg-opacity-70 transition-colors">
                            <span className={`px-2 py-0.5 text-xs rounded font-semibold uppercase ${
                              p.level === 'dangerous' ? 'bg-red-500 bg-opacity-20 text-red-400 border border-red-500 border-opacity-30' :
                              p.level === 'signature' ? 'bg-purple-500 bg-opacity-20 text-purple-400 border border-purple-500 border-opacity-30' :
                              'bg-blue-500 bg-opacity-20 text-blue-400 border border-blue-500 border-opacity-30'
                            }`}>
                              {p.level}
                            </span>
                            <div className="flex-1">
                              <div className="text-gray-300 font-mono text-sm">{p.name}</div>
                              {p.description && (
                                <div className="text-xs text-gray-500 mt-1">{p.description}</div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-400 text-center py-8">No permissions data available</p>
                    )}
                  </div>
                </div>

                {/* Report Metadata */}
                <div className="pt-6 border-t border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">App Purpose:</span>
                      <span className="text-neon-blue font-semibold">{result.purpose}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Risk Score:</span>
                      <span className={`font-semibold ${riskLevel.color}`}>{finalScore}/100</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Total Permissions:</span>
                      <span className="text-gray-300 font-semibold">{result.permissions?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Dangerous Permissions:</span>
                      <span className="text-red-400 font-semibold">{dangerousPerms}</span>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => setShowFullReport(false)}
                    className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all"
                  >
                    Close Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultPage;
