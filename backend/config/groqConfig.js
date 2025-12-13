/**
 * Groq Configuration
 * Configure Groq API for LLM-powered security analysis
 * 
 * Set GROQ_API_KEY in .env file
 * Get free API key from: https://console.groq.com/keys
 * 
 * Available models:
 * - llama-3.3-70b-versatile (Recommended - Best for detailed analysis)
 * - llama-3.1-70b-versatile (Good balance)
 * - mixtral-8x7b-32768 (Fast, good quality)
 * - gemma-7b-it (Lightweight)
 */

module.exports = {
  apiKey: process.env.GROQ_API_KEY || null,
  model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile', // Best model for security analysis
  baseUrl: 'https://api.groq.com/openai/v1',
};
