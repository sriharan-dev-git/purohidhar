// components/AccountNavbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AccountNavbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="fs-4">🕉️</span> Purohidhar
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#accountNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="accountNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/profile">👤 My Profile</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/my-bookings">📅 My Bookings</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/payments">💳 Payments</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/settings">⚙️ Settings</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/help-support">🆘 Help & Support</Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center">
            <span className="text-light me-3">
              Welcome, <strong>{user?.name?.split(' ')[0] || 'User'}</strong>
            </span>
            <Link to="/" className="btn btn-outline-light btn-sm me-2">
              🏠 Home
            </Link>
            <button 
              className="btn btn-warning btn-sm"
              onClick={logout}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AccountNavbar;