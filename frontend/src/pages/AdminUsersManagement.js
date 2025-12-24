import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminUsersManagement() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    full_name: '',
    role: 'admin'
  });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/get-admins.php', {
        headers: { 'Authorization': token }
      });
      
      if (res.data.success) {
        setAdmins(res.data.admins || []);
      }
    } catch (error) {
      console.error('Error fetching admins:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    
    try {
      const res = await API.post('/create-admin.php', formData, {
        headers: { 'Authorization': token }
      });
      
      if (res.data.success) {
        alert('Admin created successfully!');
        fetchAdmins();
        setShowForm(false);
        setFormData({
          username: '',
          email: '',
          password: '',
          full_name: '',
          role: 'admin'
        });
      } else {
        alert(res.data.message || 'Failed to create admin');
      }
    } catch (error) {
      console.error('Error creating admin:', error);
      alert('Failed to create admin');
    }
  };

  const toggleAdminStatus = async (adminId, currentStatus) => {
    if (!window.confirm('Are you sure you want to change this admin\'s status?')) return;
    
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.put('/update-admin.php', {
        id: adminId,
        is_active: currentStatus ? 0 : 1
      }, {
        headers: { 'Authorization': token }
      });
      
      if (res.data.success) {
        fetchAdmins();
        alert('Admin status updated');
      }
    } catch (error) {
      console.error('Error updating admin:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mt-4">Admin Users Management</h1>
        <button 
          className="btn btn-warning" 
          onClick={() => setShowForm(!showForm)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          {showForm ? 'Cancel' : 'Add New Admin'}
        </button>
      </div>

      {showForm && (
        <div className="card shadow mb-4">
          <div className="card-header">
            <h5 className="m-0">Create New Admin User</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleCreateAdmin}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Username *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Password *</label>
                  <input
                    type="password"
                    className="form-control"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                    minLength="6"
                  />
                  <small className="text-muted">Minimum 6 characters</small>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Role</label>
                  <select
                    className="form-select"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="admin">Admin</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
              </div>
              
              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-warning">
                  Create Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card shadow">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Full Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id}>
                    <td>{admin.id}</td>
                    <td>
                      <strong>{admin.username}</strong>
                      {admin.role === 'super_admin' && (
                        <span className="badge bg-danger ms-2">Super</span>
                      )}
                    </td>
                    <td>{admin.email}</td>
                    <td>{admin.full_name}</td>
                    <td>
                      <span className={`badge bg-${admin.role === 'super_admin' ? 'danger' : 'warning'}`}>
                        {admin.role}
                      </span>
                    </td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={admin.is_active}
                          onChange={() => toggleAdminStatus(admin.id, admin.is_active)}
                          style={{ cursor: 'pointer' }}
                        />
                        <label className="form-check-label">
                          {admin.is_active ? (
                            <span className="badge bg-success">Active</span>
                          ) : (
                            <span className="badge bg-secondary">Inactive</span>
                          )}
                        </label>
                      </div>
                    </td>
                    <td>
                      {admin.last_login ? (
                        <>
                          {new Date(admin.last_login).toLocaleDateString()}
                          <div className="small text-muted">
                            {new Date(admin.last_login).toLocaleTimeString()}
                          </div>
                        </>
                      ) : 'Never'}
                    </td>
                    <td>
                      {new Date(admin.created_at).toLocaleDateString()}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-warning">
                        <i className="bi bi-pencil"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}