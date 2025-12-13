/**
 * APK Controller
 * Handles request logic for APK upload and analysis
 * Coordinates between services and routes
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const apkParser = require('../services/apkParser');
const permissionMatcher = require('../services/permissionMatcher');
const riskScorer = require('../services/riskScorer');
const llmService = require('../services/llmService');

/**
 * In-memory job storage
 * In production, use a database like MongoDB or Redis
 */
const jobs = new Map();
const fileData = new Map();

/**
 * POST /api/upload
 * Upload APK file and extract permissions
 * 
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 */
async function uploadApk(req, res) {
  try {
    if (!req.file) {
      console.error('❌ No file uploaded in request');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log(`📦 Processing file: ${req.file.originalname}`);
    console.log(`📊 File size: ${(req.file.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`📁 Saved to: ${req.file.path}`);

    // Generate unique fileId
    const fileId = uuidv4();

    // Parse APK and extract permissions
    const permissions = await apkParser.parseApk(req.file.path);

    // Store file data for later analysis
    fileData.set(fileId, {
      filename: req.file.originalname,
      filepath: req.file.path,
      size: req.file.size,
      permissions,
      uploadedAt: new Date(),
    });

    console.log(`✓ Extracted ${permissions.length} permissions from ${req.file.originalname}`);

    // Group permissions by type
    const permissionGroups = {
      normal: permissions.filter(p => p.level === 'normal'),
      dangerous: permissions.filter(p => p.level === 'dangerous'),
      signature: permissions.filter(p => p.level === 'signature'),
    };

    res.json({
      fileId,
      permissions,
      permissionSummary: {
        total: permissions.length,
        ...Object.fromEntries(Object.entries(permissionGroups).map(([k, v]) => [k, v.length])),
      },
    });
  } catch (error) {
    console.error('❌ Error uploading APK:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({ error: error.message || 'Failed to upload APK' });
  }
}

/**
 * POST /api/analyze-start
 * Start security analysis job with SSE progress tracking
 * 
 * @param {Object} req - Express request (body: { fileId, purpose })
 * @param {Object} res - Express response
 */
async function startAnalysis(req, res) {
  try {
    const { fileId, purpose } = req.body;

    if (!fileId || !purpose) {
      return res.status(400).json({ error: 'Missing fileId or purpose' });
    }

    const file = fileData.get(fileId);
    if (!file) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Generate unique jobId
    const jobId = uuidv4();

    console.log(`🔍 Starting analysis job: ${jobId}`);

    // Initialize job
    jobs.set(jobId, {
      status: 'running',
      progress: 0,
      messages: [],
      result: null,
    });

    // Start async analysis (don't wait for completion)
    runAnalysisJob(jobId, file, purpose);

    res.json({ jobId });
  } catch (error) {
    console.error('Error starting analysis:', error);
    res.status(500).json({ error: error.message });
  }
}

/**
 * Run analysis job asynchronously
 * Emits progress updates to job object
 */
async function runAnalysisJob(jobId, file, purpose) {
  const job = jobs.get(jobId);

  try {
    // Step 1: Match permissions with purpose
    updateJobProgress(jobId, 10, 'Analyzing permissions...');
    await delay(500);

    const mismatches = permissionMatcher.findMismatches(file.permissions, purpose);
    updateJobProgress(jobId, 30, 'Calculating risk score...');
    await delay(500);

    // Step 2: Calculate risk score
    const score = riskScorer.calculateScore(file.permissions, mismatches);
    updateJobProgress(jobId, 50, 'Risk score calculated. Requesting LLM analysis...');
    await delay(500);

    // Step 3: Get LLM analysis
    updateJobProgress(jobId, 70, 'Analyzing with AI...');
    const analysis = await llmService.analyzeWithLLM(file.permissions, purpose, mismatches, score);
    updateJobProgress(jobId, 90, 'Finalizing report...');
    await delay(500);

    // Step 4: Complete
    job.result = {
      score,
      analysis,
      mismatches,
      permissions: file.permissions,
      purpose,
    };
    job.status = 'completed';
    updateJobProgress(jobId, 100, 'Analysis complete!');

    console.log(`✓ Job ${jobId} completed with score: ${score}`);
  } catch (error) {
    console.error(`✗ Job ${jobId} failed:`, error);
    job.status = 'failed';
    job.error = error.message;
    updateJobProgress(jobId, 0, `Error: ${error.message}`);
  }
}

/**
 * Helper: Update job progress
 */
function updateJobProgress(jobId, progress, message) {
  const job = jobs.get(jobId);
  if (job) {
    job.progress = progress;
    job.messages.push({
      timestamp: Date.now(),
      message,
      progress,
    });
  }
}

/**
 * GET /api/analyze/progress
 * Server-Sent Events endpoint for real-time progress
 */
function streamProgress(req, res) {
  const { jobId } = req.query;

  if (!jobId) {
    console.error('❌ SSE: Missing jobId');
    return res.status(400).json({ error: 'Missing jobId' });
  }

  const job = jobs.get(jobId);
  if (!job) {
    console.error(`❌ SSE: Job not found - ${jobId}`);
    return res.status(404).json({ error: 'Job not found' });
  }

  console.log(`✓ SSE: Starting stream for job ${jobId}`);

  // Set up SSE headers with CORS
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');

  // Send initial connection message
  res.write(`: SSE Connected\n\n`);

  let lastMessageCount = 0;
  let sentFinal = false;

  // Polling interval to send updates
  const interval = setInterval(() => {
    try {
      const currentJob = jobs.get(jobId);
      if (!currentJob) {
        console.warn(`⚠️ SSE: Job disappeared ${jobId}`);
        if (!sentFinal) {
          res.write(`event: error\ndata: ${JSON.stringify({ message: 'Job not found' })}\n\n`);
          sentFinal = true;
        }
        clearInterval(interval);
        res.end();
        return;
      }

      // Send new messages
      const newMessages = currentJob.messages.slice(lastMessageCount);
      newMessages.forEach((msg) => {
        res.write(
          `event: progress\ndata: ${JSON.stringify({
            percent: msg.progress,
            message: msg.message,
          })}\n\n`
        );
      });
      lastMessageCount = currentJob.messages.length;

      // If job is complete, send final data and close
      if (currentJob.status === 'completed' && !sentFinal) {
        console.log(`✓ SSE: Sending final result for job ${jobId}`);
        res.write(
          `event: final\ndata: ${JSON.stringify({
            score: currentJob.result.score,
            analysis: currentJob.result.analysis,
            mismatches: currentJob.result.mismatches,
            permissions: currentJob.result.permissions,
            purpose: currentJob.result.purpose,
          })}\n\n`
        );
        sentFinal = true;
        clearInterval(interval);
        setTimeout(() => res.end(), 100);
      }

      if (currentJob.status === 'failed' && !sentFinal) {
        console.error(`✗ SSE: Job failed ${jobId}: ${currentJob.error}`);
        res.write(
          `event: error\ndata: ${JSON.stringify({
            message: currentJob.error,
          })}\n\n`
        );
        sentFinal = true;
        clearInterval(interval);
        setTimeout(() => res.end(), 100);
      }
    } catch (error) {
      console.error('❌ SSE Stream Error:', error.message);
      if (!sentFinal) {
        res.write(`event: error\ndata: ${JSON.stringify({ message: error.message })}\n\n`);
        sentFinal = true;
      }
      clearInterval(interval);
      res.end();
    }
  }, 500);

  // Clean up on client disconnect
  req.on('close', () => {
    console.log(`ℹ️ SSE: Client disconnected for job ${jobId}`);
    clearInterval(interval);
  });

  // Handle errors
  req.on('error', (error) => {
    console.error(`❌ SSE: Request error for job ${jobId}:`, error.message);
    clearInterval(interval);
  });

  res.on('error', (error) => {
    console.error(`❌ SSE: Response error for job ${jobId}:`, error.message);
    clearInterval(interval);
  });
}

/**
 * GET /api/analyze/result
 * Get final result (fallback endpoint)
 */
function getResult(req, res) {
  const { jobId } = req.query;

  if (!jobId) {
    return res.status(400).json({ error: 'Missing jobId' });
  }

  const job = jobs.get(jobId);
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  if (job.status === 'running') {
    return res.status(202).json({ status: 'running', progress: job.progress });
  }

  if (job.status === 'failed') {
    return res.status(500).json({ error: job.error });
  }

  res.json(job.result);
}

/**
 * Helper: Delay function for simulation
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  uploadApk,
  startAnalysis,
  streamProgress,
  getResult,
};
