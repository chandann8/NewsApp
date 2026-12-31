import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from './apiClient';

export default function Login({ darkMode, onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedUser = username.trim();

    if (!trimmedUser || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await loginUser(trimmedUser, password);
      onLoginSuccess?.(data.user);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-bs-theme={darkMode ? 'dark' : 'light'}
      className="container d-flex align-items-center justify-content-center my-5"
      style={{ minHeight: '70vh' }}
    >
      <div
        className={`card shadow-sm w-100 ${
          darkMode ? 'bg-dark text-light border-secondary' : 'bg-white text-dark'
        }`}
        style={{ maxWidth: '420px' }}
      >
        <div className="card-body p-4">
          <h3 className="card-title text-center mb-2">Sign In</h3>
          <p
            className={`text-center small mb-4 ${
              darkMode ? 'text-white-50' : 'text-muted'
            }`}
          >
            Log in with your Drupal account to access the news feed.
          </p>

          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="login-username" className="form-label">
                Username
              </label>
              <input
                id="login-username"
                type="text"
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                disabled={loading}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                disabled={loading}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}