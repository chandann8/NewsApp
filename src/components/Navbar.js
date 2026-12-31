import React, { useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';
import SearchModal from './SearchModal';
import { isAuthenticated, logoutUser } from './apiClient';

const ROUTE_TITLES = {
  '/': 'Home',
  '/business': 'Business',
  '/technology': 'Technology',
  '/sports': 'Sports',
  '/login': 'Login',
};

export default function Navbar({
  title = 'NewsApp',
  darkMode,
  onToggleTheme,
  progress = 0,
  setProgress,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const activeSection = location.pathname.startsWith('/news/')
    ? 'Article'
    : ROUTE_TITLES[location.pathname] || 'Home';

  useEffect(() => {
    document.title = `${title} - ${activeSection}`;
  }, [title, activeSection]);

  const handleLogout = () => {
    logoutUser();
    navigate('/login', { replace: true });
  };

  return (
    <nav
      className={`navbar navbar-expand sticky-top shadow-sm ${
        darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'
      }`}
    >
      <div className="container-fluid d-flex align-items-center justify-content-between flex-nowrap gap-3">
        {/* Left: Brand + Nav Items */}
        <div className="d-flex align-items-center gap-3 flex-shrink-0">
          <Link className="navbar-brand fw-bold mb-0 text-nowrap" to="/">
            {title}
          </Link>

          {loggedIn && (
            <ul className="navbar-nav flex-row gap-2">
              <li className="nav-item">
                <NavLink className="nav-link text-nowrap" to="/" end>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link text-nowrap" to="/business">
                  Business
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link text-nowrap" to="/technology">
                  Technology
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link text-nowrap" to="/sports">
                  Sports
                </NavLink>
              </li>
            </ul>
          )}
        </div>

        {/* Center: Search Bar */}
        {loggedIn && (
          <div
            className="flex-grow-1 d-flex justify-content-center px-2"
            style={{ maxWidth: '360px' }}
          >
            <SearchModal darkMode={darkMode} />
          </div>
        )}

        {/* Right: Custom Switch + Auth Button */}
        <div className="d-flex align-items-center gap-3 flex-shrink-0">
          <div className="form-field d-flex align-items-center mb-0">
            <div className="switch">
              <input
                type="checkbox"
                id="switchMdLabel"
                role="switch"
                switch=""
                aria-label="Toggle dark mode"
                checked={Boolean(darkMode)}
                onChange={onToggleTheme}
              />
            </div>
          </div>

          {loggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className={`btn btn-sm text-nowrap ${
                darkMode ? 'btn-outline-warning' : 'btn-outline-danger'
              }`}
            >
              Logout
            </button>
          ) : (
            location.pathname !== '/login' && (
              <Link to="/login" className="btn btn-sm btn-primary text-nowrap">
                Login
              </Link>
            )
          )}
        </div>
      </div>

      {/* High-visibility loading bar pinned to the bottom of the navbar */}
      <LoadingBar
        color={darkMode ? '#38bdf8' : '#ef4444'}
        height={4}
        shadow={true}
        loaderSpeed={400}
        transitionTime={300}
        waitingTime={500}
        progress={progress}
        onLoaderFinished={() => setProgress?.(0)}
        containerStyle={{
          position: 'absolute',
          top: 'auto',
          bottom: 0,
          left: 0,
          width: '100%',
          zIndex: 1050,
        }}
      />
    </nav>
  );
}