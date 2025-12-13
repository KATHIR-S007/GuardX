/**
 * Register Page
 * User registration
 */

import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import NeonButton from '../components/NeonButton';

function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading, error } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    // Validation
    if (!formData.username || !formData.email || !formData.password) {
      setLocalError('All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    try {
      await register(formData.email, formData.password, formData.username);
      navigate('/');
    } catch (err) {
      setLocalError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="w-full max-w-md relative z-10 mt-24">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <h1 className="text-6xl font-extrabold mb-8">
            <span className="neon-glow-text">Guard</span>
            <span className="neon-text-purple">X</span>
          </h1>
          <h2 className="text-3xl font-bold mb-2 text-white">Join GuardX</h2>
          <p className="text-gray-400 text-lg">Create your account to get started</p>
        </div>

        {/* Register Form */}
        <div className="glass-card p-10 slide-in-up">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">👤</span>
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-purple-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-purple-500/20"
                placeholder="Choose a username"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">📧</span>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-purple-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-purple-500/20"
                placeholder="your@email.com"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">🔒</span>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-purple-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-purple-500/20"
                placeholder="Create a password"
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 flex items-center gap-2">
                <span className="text-lg">🔐</span>
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-900 bg-opacity-50 border-2 border-purple-500 border-opacity-30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:border-opacity-60 transition-all focus:shadow-lg focus:shadow-purple-500/20"
                placeholder="Confirm your password"
              />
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
                variant="secondary"
                className="w-full text-lg py-5"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>✨</span>
                    <span>Create Account</span>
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
              <span className="px-4 bg-slate-900 text-gray-400">Already a member?</span>
            </div>
          </div>

          {/* Login Link */}
          <Link to="/login" className="block">
            <div className="text-center p-4 border-2 border-cyan-500 border-opacity-30 rounded-xl hover:border-opacity-60 hover:bg-cyan-500 hover:bg-opacity-10 transition-all group">
              <p className="text-gray-300 font-medium group-hover:text-white">
                Already have an account? <span className="text-cyan-400 font-bold">Sign in here</span>
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
