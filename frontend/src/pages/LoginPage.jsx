/**
 * Login Page
 * User authentication
 */

import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import NeonButton from '../components/NeonButton';

function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!email || !password) {
      setLocalError('Email and password are required');
      return;
    }

    try {
      await login(email, password);
      navigate('/upload');
    } catch (err) {
      setLocalError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="w-full max-w-md relative z-10 mt-24">
        {/* Header */}
        <div className="text-center mb-12 fade-in" style={{animationDelay: '0.1s'}}>
          <h1 className="text-6xl font-extrabold mb-8">
            <span className="neon-glow-text">Guard</span>
            <span className="neon-text-purple">X</span>
          </h1>
          <h2 className="text-3xl font-bold mb-2 text-white">Welcome Back</h2>
          <p className="text-gray-400 text-lg">Sign in to continue your security analysis</p>
        </div>

        {/* Login Form */}
        <div className="glass-card p-10 slide-in-up" style={{animationDelay: '0.2s'}}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">📧</span>
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-cyan-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-cyan-500/20"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">🔒</span>
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-cyan-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-cyan-500/20"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* Error Message */}
            {(localError || error) && (
              <div className="p-4 bg-red-500 bg-opacity-20 border-2 border-red-500 border-opacity-50 rounded-xl text-red-400 text-sm font-medium flex items-center gap-3 animate-pulse">
                <span className="text-2xl">⚠️</span>
                <span>{localError || error}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <NeonButton
                type="submit"
                disabled={loading}
                className="w-full text-lg py-5"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>Sign In</span>
                    <span className="text-xl">→</span>
                  </span>
                )}
              </NeonButton>
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-slate-900 text-gray-400">New to GuardX?</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <Link to="/register" className="block">
            <div className="text-center p-4 border-2 border-purple-500 border-opacity-30 rounded-xl hover:border-opacity-60 hover:bg-purple-500 hover:bg-opacity-10 transition-all group">
              <p className="text-gray-300 font-medium group-hover:text-white">
                Don't have an account? <span className="text-purple-400 font-bold">Sign up here</span>
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
