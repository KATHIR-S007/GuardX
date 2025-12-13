/**
 * Landing Page - Premium GuardX Homepage
 * Stunning hero section with animations - Fully Responsive
 */

import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function LandingPage() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      navigate('/upload', { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-3 py-12 sm:py-16 md:py-20">
        {/* Logo - Responsive sizing */}
        <div className="mb-4 sm:mb-6 md:mb-8 fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight">
            <span className="neon-glow-text">Guard</span>
            <span className="neon-text-purple">X</span>
          </h1>
          <div className="h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 lg:w-32 mx-auto mt-2 sm:mt-3 md:mt-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full"></div>
        </div>

        {/* Tagline - Responsive */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10 space-y-2 sm:space-y-3 md:space-y-4 max-w-4xl px-3 slide-in-up">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
            AI-Powered Security Analysis
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              for Android Applications
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-300 leading-relaxed">
            Upload any APK file and get instant security insights powered by advanced AI
          </p>
        </div>

        {/* CTA Buttons - Fully responsive */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 md:mb-10 px-3 w-full max-w-md slide-in-up" style={{animationDelay: '0.2s'}}>
          <button
            onClick={() => navigate('/register')}
            className="group relative px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm md:text-base lg:text-lg text-white transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
              <span>Get Started Free</span>
              <span className="text-base sm:text-lg md:text-xl group-hover:translate-x-2 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>

          <button
            onClick={() => navigate('/login')}
            className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-white/5 backdrop-blur-xl border-2 border-white/20 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm md:text-base lg:text-lg text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
          >
            Sign In
          </button>
        </div>

        {/* Features Grid - Fully responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-6xl w-full mt-4 sm:mt-6 md:mt-8 px-3">
          {[
            {
              icon: '🔒',
              title: 'Deep Security Scan',
              description: 'Comprehensive analysis of permissions and potential threats',
              gradient: 'from-cyan-500 to-blue-600',
            },
            {
              icon: '🤖',
              title: 'AI-Powered Insights',
              description: 'Machine learning algorithms detect security risks',
              gradient: 'from-blue-500 to-purple-600',
            },
            {
              icon: '⚡',
              title: 'Instant Results',
              description: 'Get detailed reports in seconds, not hours',
              gradient: 'from-purple-500 to-pink-600',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="glass-card p-3 sm:p-4 md:p-5 lg:p-6 hover:scale-105 transition-all duration-500 group cursor-pointer"
              style={{animationDelay: `${0.3 + index * 0.1}s`}}
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${feature.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-2xl`}>
                {feature.icon}
              </div>
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white mb-1.5 sm:mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">{feature.description}</p>
              <div className={`mt-2 sm:mt-3 md:mt-4 h-0.5 sm:h-1 w-0 group-hover:w-full bg-gradient-to-r ${feature.gradient} rounded-full transition-all duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators - Responsive */}
        <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10 text-gray-400 px-3">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">100K+</div>
            <div className="text-xs sm:text-sm">Apps Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">99.9%</div>
            <div className="text-xs sm:text-sm">Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">&lt;10s</div>
            <div className="text-xs sm:text-sm">Avg. Scan Time</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
