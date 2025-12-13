module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00d9ff',
        'neon-purple': '#d946ef',
        'neon-cyan': '#00ffff',
        'dark-bg': '#0b0f14',
        'dark-card': '#1a1f2e',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(0, 217, 255, 0.5)',
        'neon-glow-purple': '0 0 20px rgba(217, 70, 239, 0.5)',
      },
    },
  },
  plugins: [],
};
