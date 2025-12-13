/**
 * API Service
 * Axios calls to backend endpoints
 */

import axios from 'axios';

// Detect if running on localhost or network
const getApiBase = () => {
  const hostname = window.location.hostname;
  const port = '5000';
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `http://localhost:${port}`;
  }
  // For network access, use the same host with port 5000
  return `http://${hostname}:${port}`;
};

const API_BASE = getApiBase();

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add authorization header to all requests
 */
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Authentication Methods
 */

export async function register(email, password, username) {
  try {
    const response = await client.post('/auth/register', {
      email,
      password,
      username,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Registration failed');
  }
}

export async function login(email, password) {
  try {
    const response = await client.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Login failed');
  }
}

export async function getProfile(token) {
  try {
    const response = await axios.get(`${API_BASE}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch profile');
  }
}

export async function logout() {
  try {
    const response = await client.post('/auth/logout');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Logout failed');
  }
}

/**
 * Upload APK file
 */
export async function uploadApk(file) {
  const formData = new FormData();
  formData.append('file', file);
  const token = localStorage.getItem('authToken');

  try {
    const response = await axios.post(`${API_BASE}/api/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Upload failed');
  }
}

/**
 * Start security analysis
 */
export async function startAnalysis(fileId, purpose) {
  try {
    const response = await client.post('/api/analyze-start', {
      fileId,
      purpose,
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Analysis failed');
  }
}

/**
 * Get analysis result (fallback if SSE missed)
 */
export async function getAnalysisResult(jobId) {
  try {
    const response = await client.get('/api/analyze/result', {
      params: { jobId },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch result');
  }
}

export default client;
