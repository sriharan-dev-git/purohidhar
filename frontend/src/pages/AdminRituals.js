import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminRituals() {
  const [rituals, setRituals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    duration: '',
    is_active: 1
  });

  useEffect(() => {
    fetchRituals();
  }, []);

  const fetchRituals = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/admin-rituals.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setRituals(res.data.rituals || []);
      }
    } catch (error) {
      console.error('Error fetching rituals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    
    try {
      const method = editing ? 'PUT' : 'POST';
      const endpoint = '/admin-rituals.php';
      
      const dataToSend = editing ? { ...formData, id: editing.id } : formData;
      
      const res = await API({
        method,
        url: endpoint,
        data: dataToSend,
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchRituals();
        resetForm();
        alert(editing ? 'Ritual updated successfully' : 'Ritual added successfully');
      } else {
        alert(res.data.message || 'Operation failed');
      }
    } catch (error) {
      console.error('Error saving ritual:', error);
      alert('Failed to save ritual');
    }
  };

  const handleEdit = (ritual) => {
    setEditing(ritual);
    setFormData({
      name: ritual.name,
      description: ritual.description || '',
      price: ritual.price,
      duration: ritual.duration || '',
      is_active: ritual.is_active || 1
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ritual?')) return;
    
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API({
        method: 'DELETE',
        url: '/admin-rituals.php',
        data: { id },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchRituals();
        alert('Ritual deleted successfully');
      } else {
        alert(res.data.message || 'Failed to delete');
      }
    } catch (error) {
      console.error('Error deleting ritual:', error);
      alert('Failed to delete ritual');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      duration: '',
      is_active: 1
    });
    setEditing(null);
    setShowForm(false);
  };

  const toggleActive = async (ritual) => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API({
        method: 'PUT',
        url: '/admin-rituals.php',
        data: {
          id: ritual.id,
          name: ritual.name,
          description: ritual.description,
          price: ritual.price,
          duration: ritual.duration,
          is_active: ritual.is_active ? 0 : 1
        },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchRituals();
        alert('Ritual status updated');
      }
    } catch (error) {
      console.error('Error updating ritual:', error);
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
        <h1 className="mt-4">Manage Rituals</h1>
        <button 
          className="btn btn-warning" 
          onClick={() => setShowForm(!showForm)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          {showForm ? 'Cancel' : 'Add New Ritual'}
        </button>
      </div>

      {showForm && (
        <div className="card shadow mb-4">
          <div className="card-header">
            <h5 className="m-0">{editing ? 'Edit Ritual' : 'Add New Ritual'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Ritual Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Price (₹) *</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Duration</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., 2 hours, 1 day"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.is_active}
                    onChange={(e) => setFormData({...formData, is_active: parseInt(e.target.value)})}
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>
              </div>
              
              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-warning">
                  {editing ? 'Update' : 'Add'} Ritual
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
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rituals.map((ritual) => (
                  <tr key={ritual.id}>
                    <td>{ritual.id}</td>
                    <td>
                      <strong>{ritual.name}</strong>
                    </td>
                    <td>
                      <small className="text-muted">
                        {ritual.description && ritual.description.length > 100
                          ? `${ritual.description.substring(0, 100)}...`
                          : ritual.description || 'No description'}
                      </small>
                    </td>
                    <td>
                      <span className="fw-bold text-success">₹{ritual.price}</span>
                    </td>
                    <td>{ritual.duration || 'N/A'}</td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={ritual.is_active}
                          onChange={() => toggleActive(ritual)}
                          style={{ cursor: 'pointer' }}
                        />
                        <label className="form-check-label">
                          {ritual.is_active ? (
                            <span className="badge bg-success">Active</span>
                          ) : (
                            <span className="badge bg-secondary">Inactive</span>
                          )}
                        </label>
                      </div>
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button 
                          className="btn btn-outline-warning"
                          onClick={() => handleEdit(ritual)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => handleDelete(ritual.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {rituals.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-book fs-1 text-muted mb-3"></i>
                <h5>No Rituals Found</h5>
                <p className="text-muted">Add your first ritual using the button above.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}