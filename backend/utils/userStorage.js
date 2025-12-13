const fs = require('fs').promises;
const path = require('path');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

/**
 * Read all users from users.json
 */
async function readUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // File doesn't exist, return empty array
      return [];
    }
    throw error;
  }
}

/**
 * Write users array to users.json
 */
async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

/**
 * Find a user by email
 */
async function findUserByEmail(email) {
  const users = await readUsers();
  return users.find(user => user.email === email);
}

/**
 * Find a user by username
 */
async function findUserByUsername(username) {
  const users = await readUsers();
  return users.find(user => user.username === username);
}

/**
 * Create a new user
 */
async function createUser(userData) {
  const users = await readUsers();
  
  // Check if user already exists
  const existingEmail = users.find(user => user.email === userData.email);
  if (existingEmail) {
    throw new Error('Email already registered');
  }
  
  const existingUsername = users.find(user => user.username === userData.username);
  if (existingUsername) {
    throw new Error('Username already taken');
  }
  
  // Store password in plain text
  const newUser = {
    id: Date.now().toString(),
    username: userData.username,
    email: userData.email,
    password: userData.password,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  await writeUsers(users);
  
  // Return user without password
  const { password, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
}

/**
 * Validate user credentials
 */
async function validateCredentials(email, password) {
  const user = await findUserByEmail(email);
  
  if (!user) {
    return null;
  }
  
  // Direct password comparison (plain text)
  if (user.password !== password) {
    return null;
  }
  
  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

/**
 * Get all users (without passwords)
 */
async function getAllUsers() {
  const users = await readUsers();
  return users.map(({ password, ...user }) => user);
}

module.exports = {
  readUsers,
  writeUsers,
  findUserByEmail,
  findUserByUsername,
  createUser,
  validateCredentials,
  getAllUsers
};
