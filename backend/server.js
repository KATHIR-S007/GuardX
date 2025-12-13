/**
 * GuardX Backend - Express Server
 * Main entry point for the APK security analysis API
 * 
 * Endpoints:
 * - POST /upload - Upload and parse APK file
 * - POST /analyze-start - Start security analysis job
 * - GET /analyze/progress - Server-Sent Events for job progress
 * - GET /analyze/result - Get final analysis result
 */

const express = require('express');
const multer = require('multer');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const apkRoutes = require('./routes/apkRoutes');
const authRoutes = require('./routes/authRoutes');
const { verifyToken } = require('./middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

/**
 * Middleware Configuration
 */
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
  allowedHeaders: ['*'],
  credentials: false,
  optionsSuccessStatus: 200
}));
app.use(bodyParser.json({ limit: '300mb' }));
app.use(bodyParser.urlencoded({ limit: '300mb', extended: true }));

// Log all requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    cb(null, `${timestamp}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 300 * 1024 * 1024, // 300MB in bytes
  },
  fileFilter: (req, file, cb) => {
    // Accept .apk, .xapk, and .aab files with any mimetype
    const filename = file.originalname.toLowerCase();
    if (filename.endsWith('.apk') || filename.endsWith('.xapk') || filename.endsWith('.aab')) {
      cb(null, true);
    } else {
      cb(new Error('Only APK, XAPK, and AAB files are allowed'));
    }
  },
});

/**
 * Attach multer to req for use in routes
 */
app.use((req, res, next) => {
  req.upload = upload.single('file');
  next();
});

/**
 * Root endpoint - API information
 */
app.get('/', (req, res) => {
  res.json({
    status: 'GuardX Backend Running',
    message: 'APK Security Analysis API with Authentication',
    endpoints: {
      auth: {
        register: 'POST /auth/register',
        login: 'POST /auth/login',
        profile: 'GET /auth/profile (requires token)',
        logout: 'POST /auth/logout (requires token)',
      },
      apk: {
        upload: 'POST /api/upload (requires token)',
        analyzeStart: 'POST /api/analyze-start (requires token)',
        analyzeProgress: 'GET /api/analyze/progress (public)',
        analyzeResult: 'GET /api/analyze/result (requires token)',
      },
      health: 'GET /health'
    }
  });
});

/**
 * Authentication Routes (Public)
 */
app.use('/auth', authRoutes);

/**
 * Public SSE endpoint (no auth required for EventSource compatibility)
 */
app.get('/api/analyze/progress', require('./controllers/apkController').streamProgress);

/**
 * Protected APK Analysis Routes (authentication required)
 */
app.use('/api', verifyToken, apkRoutes);

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date().toISOString() });
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    error: err.message || 'Internal Server Error',
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  console.error(`404 Not Found: ${req.method} ${req.path}`);
  res.status(404).json({ error: `Endpoint not found: ${req.method} ${req.path}` });
});

/**
 * Start server
 */
const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const LOCAL_IP = getLocalIP();

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ GuardX Backend running`);
  console.log(`✓ Local:   http://localhost:${PORT}`);
  console.log(`✓ Network: http://${LOCAL_IP}:${PORT}`);
  console.log(`✓ Upload endpoint: POST http://${LOCAL_IP}:${PORT}/api/upload`);
  console.log(`✓ Health check: GET http://${LOCAL_IP}:${PORT}/health`);
});
