import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    verified: 0
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      // You'll need to create this API endpoint
      const res = await API.get('/admin-users.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setUsers(res.data.users || []);
        calculateStats(res.data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (userList) => {
    setStats({
      total: userList.length,
      active: userList.filter(u => u.is_active !== 0).length,
      verified: userList.filter(u => u.email_verified_at).length
    });
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.put('/admin-users.php', {
        id: userId,
        is_active: currentStatus ? 0 : 1
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchUsers();
        alert('User status updated');
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone?.includes(searchTerm)
  );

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
      <h1 className="mt-4">Manage Users</h1>
      
      {/* Stats Cards */}
      <div className="row mt-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Total Users</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.total}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-people fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-success shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Active Users</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.active}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-person-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-warning shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Email Verified</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.verified}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-envelope-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-info shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Total Bookings</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">
                    {users.reduce((sum, user) => sum + (parseInt(user.total_bookings) || 0), 0)}
                  </div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-calendar-check fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="m-0 fw-bold text-gray-800">All Users</h6>
            <div className="input-group" style={{ width: '300px' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-outline-warning" type="button">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Contact</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th>Verified</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>
                      <div>
                        <strong>{user.name}</strong>
                        <div className="small text-muted">ID: {user.id}</div>
                      </div>
                    </td>
                    <td>
                      <div>{user.email}</div>
                      <div className="small text-muted">{user.phone || 'No phone'}</div>
                    </td>
                    <td>
                      <span className="badge bg-warning">
                        {user.total_bookings || 0} bookings
                      </span>
                    </td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={user.is_active !== 0}
                          onChange={() => handleToggleStatus(user.id, user.is_active)}
                          style={{ cursor: 'pointer' }}
                        />
                        <label className="form-check-label">
                          {user.is_active !== 0 ? (
                            <span className="badge bg-success">Active</span>
                          ) : (
                            <span className="badge bg-secondary">Inactive</span>
                          )}
                        </label>
                      </div>
                    </td>
                    <td>
                      {user.email_verified_at ? (
                        <span className="badge bg-success">
                          <i className="bi bi-check-circle me-1"></i>
                          Verified
                        </span>
                      ) : (
                        <span className="badge bg-warning">
                          <i className="bi bi-clock me-1"></i>
                          Pending
                        </span>
                      )}
                    </td>
                    <td>
                      {new Date(user.created_at).toLocaleDateString()}
                      <div className="small text-muted">
                        {new Date(user.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button className="btn btn-outline-warning">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-outline-info">
                          <i className="bi bi-envelope"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredUsers.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-people fs-1 text-muted mb-3"></i>
                {searchTerm ? (
                  <>
                    <h5>No Users Found</h5>
                    <p className="text-muted">No users match your search criteria.</p>
                    <button 
                      className="btn btn-warning"
                      onClick={() => setSearchTerm('')}
                    >
                      Clear Search
                    </button>
                  </>
                ) : (
                  <>
                    <h5>No Users Found</h5>
                    <p className="text-muted">No users have registered yet.</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}