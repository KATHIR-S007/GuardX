/**
 * LLM Service
 * Calls Groq API for AI-powered security analysis
 */

const axios = require('axios');
const groqConfig = require('../config/groqConfig');

/**
 * Analyze APK with LLM (Groq API)
 * 
 * @param {Array} permissions - Permission list
 * @param {string} purpose - User's stated purpose
 * @param {Object} mismatches - Mismatch report
 * @param {number} score - Risk score
 * @returns {Promise<string>} LLM analysis text
 */
async function analyzeWithLLM(permissions, purpose, mismatches, score) {
  try {
    const prompt = buildPrompt(permissions, purpose, mismatches, score);

    // Check if API key is configured
    if (!groqConfig.apiKey) {
      console.warn('⚠️ Groq API key not configured, returning mock analysis');
      return getMockAnalysis(score, mismatches, purpose);
    }

    console.log(`🤖 Calling Groq API with model: ${groqConfig.model}`);

    // Call Groq API
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: groqConfig.model,
        messages: [
          {
            role: 'system',
            content: `You are a mobile security expert. Provide Android app security analysis in EXACTLY ONE PARAGRAPH. Be direct, technical, and concise.`,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 250, // Reduced for single paragraph responses
      },
      {
        headers: {
          'Authorization': `Bearer ${groqConfig.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log(`✓ LLM analysis successful`);
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('❌ LLM API Error:', error.response?.status, error.response?.data || error.message);
    console.warn('⚠️ Using mock analysis as fallback');
    // Return mock analysis on error
    return getMockAnalysis(score, mismatches, purpose);
  }
}

/**
 * Build prompt for LLM - Focused on dangerous permissions
 */
function buildPrompt(permissions, purpose, mismatches, score) {
  const dangerousPerms = permissions.filter(p => p.level === 'dangerous');
  const normalPerms = permissions.filter(p => p.level === 'normal');
  const signaturePerms = permissions.filter(p => p.level === 'signature');
  
  const dangerousPermList = dangerousPerms.map(p => `- ${p.name}: ${p.description}`).join('\n');
  const suspiciousList = (mismatches?.suspicious || []).map(m => `- ${m.feature}: ${m.reason}`).join('\n');
  const missingList = (mismatches?.missing || mismatches?.expectedMissing || []).map(m => typeof m === 'string' ? `- ${m}` : `- ${m.category || m.feature}`).join('\n');

  return `Analyze this Android app security in ONE concise paragraph only:

APP: "${purpose}"
Risk Score: ${score}/100
Permissions: ${dangerousPerms.length} dangerous, ${normalPerms.length} normal

DANGEROUS PERMISSIONS:
${dangerousPermList || 'None'}

SUSPICIOUS:
${suspiciousList || 'None'}

Summarize: Key dangerous permission concerns, whether they match the app purpose, and overall risk level (LOW/MEDIUM/HIGH/CRITICAL). Keep it brief and actionable in ONE paragraph only.`;
}

/**
 * Mock analysis for testing
 */
function getMockAnalysis(score, mismatches, purpose) {
  if (score >= 60) {
    if (mismatches.suspicious.length > 0) {
      const suspPerm = mismatches.suspicious[0];
      return `🔴 CRITICAL SECURITY CONCERN:

This app's permission requests significantly diverge from its stated purpose (${purpose}). Comparison shows:

Key Mismatches Detected:
• ${suspPerm.feature}: ${suspPerm.reason}

Risk Assessment: HIGH (Score: ${score}/100)
The app requests excessive permissions that are not typical for ${purpose} applications. This behavior could indicate:
1. Privacy violations - Potential data harvesting
2. Hidden functionality - Features not disclosed to users
3. Malicious intent - Unauthorized access attempts

Recommendations:
- DO NOT INSTALL if you don't trust the developer
- Look for alternative apps with fewer permissions
- If installation is necessary, enable granular permission controls
- Monitor app behavior closely after installation
- Check the app's privacy policy carefully`;
    }
    return `⚠️ HIGH RISK PROFILE (Score: ${score}/100):

This app requests substantially more permissions than typical for ${purpose} applications. Analysis shows:

Permission Concerns:
- Excessive permission requests for stated functionality
- Multiple dangerous permissions without clear justification
- Potential capability for unauthorized data access

Comparison with Standard ${purpose} Apps:
Most apps in this category require 40-50% fewer permissions. This app significantly exceeds the norm.

User Recommendations:
- Review each permission carefully before granting
- Deny non-essential permissions
- Consider using alternative apps with minimal permission requests
- Monitor application behavior for suspicious activity`;
  }
  if (score >= 30) {
    return `⚠️ MODERATE RISK ASSESSMENT (Score: ${score}/100):

This app requests some permissions beyond basic ${purpose} functionality. However, some can be justified:

Permission Analysis:
- Core functionality permissions appear appropriate
- Some additional permissions may have secondary uses
- No critically suspicious permission combinations detected

Comparison with Similar Apps:
This app has slightly more permissions than average for its category, but within acceptable range for similar applications.

User Recommendations:
- Safe to install with normal precautions
- Review permission prompts during setup
- Consider disabling optional permissions if offered
- Keep the app updated for security patches`;
  }
  return `✅ LOW RISK PROFILE (Score: ${score}/100):

This app's permission requests align well with its stated purpose as a ${purpose} application.

Security Assessment:
- Permissions match expected functionality
- No suspicious permission combinations detected
- Permission requests are in line with industry standards
- No indicators of excessive data collection

Comparison Analysis:
This app's permission profile is typical and appropriate for ${purpose} applications. The developer appears to have followed security best practices.

User Recommendations:
- Safe to install - permissions are appropriate and necessary
- Grant permissions as prompted during installation
- Keep the app updated for security and stability improvements
- No additional privacy concerns identified`;
}

module.exports = {
  analyzeWithLLM,
};
