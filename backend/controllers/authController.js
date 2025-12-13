/**
 * Authentication Controller
 * Handle user registration, login, and token management
 */

const { generateToken } = require('../middleware/authMiddleware');
const {
  createUser,
  validateCredentials,
  findUserByEmail
} = require('../utils/userStorage');

/**
 * POST /auth/register
 * Register a new user
 */
async function register(req, res) {
  try {
    const { email, password, username } = req.body;

    // Validation
    if (!email || !password || !username) {
      return res.status(400).json({ error: 'Email, password, and username are required' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Password strength validation
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Create user using userStorage
    const user = await createUser({ email, password, username });

    // Generate token
    const token = generateToken(user.id, email, 'user');

    console.log(`✓ User registered: ${email}`);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        userId: user.id,
        email: user.email,
        username: user.username,
        role: 'user',
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    if (error.message === 'Email already registered' || error.message === 'Username already taken') {
      return res.status(409).json({ error: error.message });
    }
    
    res.status(500).json({ error: 'Registration failed' });
  }
}

/**
 * POST /auth/login
 * Login user and return JWT token
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Validate credentials using userStorage
    const user = await validateCredentials(email, password);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user.id, email, 'user');

    console.log(`✓ User logged in: ${email}`);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        userId: user.id,
        email: user.email,
        username: user.username,
        role: 'user',
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
}

/**
 * GET /auth/profile
 * Get current user profile
 */
async function getProfile(req, res) {
  try {
    const user = await findUserByEmail(req.user.email);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      userId: user.id,
      email: user.email,
      username: user.username,
      role: 'user',
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
}

/**
 * POST /auth/logout
 * Logout user (invalidate token on client side)
 */
function logout(req, res) {
  console.log(`✓ User logged out: ${req.user.email}`);
  res.json({ success: true, message: 'Logged out successfully' });
}

module.exports = {
  register,
  login,
  getProfile,
  logout,
};
