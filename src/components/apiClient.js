const API_ROOT = 'http://localhost/drupal/api/v1';

export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || `${API_ROOT}/news`;

const TOKEN_KEY = 'news_api_jwt';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function loginUser(username, password) {
  const response = await fetch(`${API_ROOT}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok || data.status !== 'ok') {
    throw new Error(data.message || 'Login failed.');
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  return data;
}

export async function fetchWithAuth(url, options = {}) {
  const token = getToken();

  if (!token) {
    throw new Error('Please log in to view news articles.');
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (response.status === 401) {
    logoutUser();
    throw new Error('Session expired. Please log in again.');
  }

  if (response.status === 403) {
    throw new Error('Forbidden: This user account is inactive or blocked.');
  }

  if (response.status === 429) {
    const retryAfter = response.headers.get('Retry-After') || 60;
    throw new Error(`Rate limit exceeded. Try again in ${retryAfter} seconds.`);
  }

  return response;
}