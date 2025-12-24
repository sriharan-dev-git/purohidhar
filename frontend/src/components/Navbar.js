// components/Navbar.js
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      setMobileMenuOpen(false);
      setAccountDropdownOpen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light shadow-sm fixed-top py-3">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/" onClick={closeMobileMenu}>
          <div className="bg-warning rounded-circle p-2 me-3">
            <span className="fs-4 text-white">🕉️</span>
          </div>
          <div>
            <div className="fw-bold fs-4" style={{ color: '#8B4513' }}>Purohidhar</div>
            <small className="text-muted" style={{ fontSize: '0.75rem' }}>
              Sacred Rituals & Services
            </small>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler border-0"
          type="button" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-semibold d-flex align-items-center" 
                to="/" 
                onClick={closeMobileMenu}
              >
                <i className="bi bi-house-door me-2"></i> Home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-semibold d-flex align-items-center" 
                to="/rituals" 
                onClick={closeMobileMenu}
              >
                <i className="bi bi-candle me-2"></i> Rituals
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-semibold d-flex align-items-center" 
                to="/purohidhars" 
                onClick={closeMobileMenu}
              >
                <i className="bi bi-person-badge me-2"></i> Purohidhars
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link 
                className="nav-link fw-semibold d-flex align-items-center" 
                to="/contact" 
                onClick={closeMobileMenu}
              >
                <i className="bi bi-telephone me-2"></i> Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons */}
          <div className="d-flex align-items-center">
            {isAuthenticated ? (
              <div className="dropdown" ref={dropdownRef}>
                <button 
                  className="btn btn-light rounded-pill dropdown-toggle d-flex align-items-center px-3 py-2 shadow-sm"
                  type="button"
                  onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                  aria-expanded={accountDropdownOpen}
                >
                  <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '32px', height: '32px' }}>
                    <i className="bi bi-person text-white"></i>
                  </div>
                  <div className="text-start">
                    <div className="fw-bold" style={{ fontSize: '0.9rem', color: '#333' }}>
                      {user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'User'}
                    </div>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                      My Account
                    </small>
                  </div>
                </button>
                <ul className={`dropdown-menu dropdown-menu-end shadow border-0 mt-2 ${accountDropdownOpen ? 'show' : ''}`} style={{ minWidth: '220px' }}>
                  <li>
                    <h6 className="dropdown-header text-white fw-normal">
                      <i className="bi bi-person-circle me-2"></i>
                      Welcome, {user?.name?.split(' ')[0] || 'User'}
                    </h6>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <Link className="dropdown-item py-2" to="/account" onClick={() => {
                      setAccountDropdownOpen(false);
                      closeMobileMenu();
                    }}>
                      <i className="bi bi-speedometer2 me-2 text-warning"></i> Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2" to="/profile" onClick={() => {
                      setAccountDropdownOpen(false);
                      closeMobileMenu();
                    }}>
                      <i className="bi bi-person me-2 text-warning"></i> Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2" to="/my-bookings" onClick={() => {
                      setAccountDropdownOpen(false);
                      closeMobileMenu();
                    }}>
                      <i className="bi bi-calendar-check me-2 text-warning"></i> My Bookings
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2" to="/payments" onClick={() => {
                      setAccountDropdownOpen(false);
                      closeMobileMenu();
                    }}>
                      <i className="bi bi-credit-card me-2 text-warning"></i> Payments
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <button 
                      className="dropdown-item py-2 text-danger" 
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center">
                <Link 
                  to="/login" 
                  className="btn btn-outline-warning rounded-pill px-4 me-2 d-flex align-items-center"
                  onClick={closeMobileMenu}
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i> Login
                </Link>
                <Link 
                  to="/register" 
                  className="btn btn-warning rounded-pill px-4 d-flex align-items-center shadow"
                  onClick={closeMobileMenu}
                >
                  <i className="bi bi-person-plus me-2"></i> Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;