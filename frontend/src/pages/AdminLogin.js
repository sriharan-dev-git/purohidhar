import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../api/api';

export default function AdminLogin() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/admin-login.php', formData);
      
      if (res.data.success) {
        // Store admin info in localStorage
        localStorage.setItem('admin_token', res.data.admin.token);
        localStorage.setItem('admin_info', JSON.stringify(res.data.admin));
        
        // Redirect to admin dashboard
        navigate('/admin/dashboard');
      } else {
        setError(res.data.message || 'Login failed');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-warning">Admin Login</h2>
                  <p className="text-muted">Access the admin dashboard</p>
                </div>

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Username or Email</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-warning w-100 py-3 fw-bold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Logging in...
                      </>
                    ) : 'Login'}
                  </button>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted small">
                    <i className="bi bi-shield-lock me-1"></i>
                    Secure admin access only
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-4">
              <a href="/" className="text-decoration-none">
                <i className="bi bi-arrow-left me-1"></i>
                Back to Main Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}