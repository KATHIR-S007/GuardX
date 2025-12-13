/**
 * Auth Routes
 * Handle authentication endpoints
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * POST /auth/register
 * Register new user
 */
router.post('/register', authController.register);

/**
 * POST /auth/login
 * Login and get JWT token
 */
router.post('/login', authController.login);

/**
 * GET /auth/profile
 * Get current user profile (protected)
 */
router.get('/profile', verifyToken, authController.getProfile);

/**
 * POST /auth/logout
 * Logout user (protected)
 */
router.post('/logout', verifyToken, authController.logout);

module.exports = router;
