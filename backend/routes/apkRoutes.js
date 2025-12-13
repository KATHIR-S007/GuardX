/**
 * APK Routes
 * Defines all endpoints for APK upload and analysis
 * 
 * - POST /upload - Upload APK and extract permissions
 * - POST /analyze-start - Start analysis job
 * - GET /analyze/progress - Stream progress via SSE
 * - GET /analyze/result - Get final result
 */

const express = require('express');
const router = express.Router();
const apkController = require('../controllers/apkController');

/**
 * POST /api/upload
 * Upload APK file and extract permissions
 * Returns: { fileId, permissions[], permissionSummary }
 */
router.post('/upload', (req, res, next) => {
  req.upload(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    apkController.uploadApk(req, res);
  });
});

/**
 * POST /api/analyze-start
 * Start security analysis job
 * Body: { fileId, purpose }
 * Returns: { jobId }
 */
router.post('/analyze-start', apkController.startAnalysis);

/**
 * GET /api/analyze/progress
 * Server-Sent Events endpoint for job progress
 * Query: ?jobId=<jobId>
 * Streams: { type: 'progress' | 'final', percent, message, score, analysis, mismatches }
 */
router.get('/analyze/progress', apkController.streamProgress);

/**
 * GET /api/analyze/result
 * Get final analysis result (fallback if SSE missed)
 * Query: ?jobId=<jobId>
 * Returns: { score, analysis, mismatches }
 */
router.get('/analyze/result', apkController.getResult);

module.exports = router;
