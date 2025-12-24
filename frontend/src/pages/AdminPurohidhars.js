import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminPurohidhars() {
  const [purohidhars, setPurohidhars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    experience: '',
    specialty: '',
    languages: '',
    phone: '',
    email: '',
    rating: 4.5,
    description: '',
    experience_years: 0,
    location: '',
    available: 1
  });

  useEffect(() => {
    fetchPurohidhars();
  }, []);

  const fetchPurohidhars = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/admin-purohidhars.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setPurohidhars(res.data.purohidhars);
      }
    } catch (error) {
      console.error('Error fetching purohidhars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    
    try {
      const endpoint = editing ? '/admin-purohidhars.php' : '/admin-purohidhars.php';
      const method = editing ? 'PUT' : 'POST';
      
      const dataToSend = editing ? { ...formData, id: editing.id } : formData;
      
      const res = await API({
        method,
        url: endpoint,
        data: dataToSend,
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchPurohidhars();
        resetForm();
        alert(editing ? 'Purohidhar updated successfully' : 'Purohidhar added successfully');
      } else {
        alert(res.data.message || 'Operation failed');
      }
    } catch (error) {
      console.error('Error saving purohidhar:', error);
      alert('Failed to save purohidhar');
    }
  };

  const handleEdit = (purohidhar) => {
    setEditing(purohidhar);
    setFormData({
      name: purohidhar.name,
      experience: purohidhar.experience,
      specialty: purohidhar.specialty,
      languages: purohidhar.languages,
      phone: purohidhar.phone,
      email: purohidhar.email || '',
      rating: purohidhar.rating || 4.5,
      description: purohidhar.description || '',
      experience_years: purohidhar.experience_years || 0,
      location: purohidhar.location || '',
      available: purohidhar.available || 1
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this purohidhar?')) return;
    
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API({
        method: 'DELETE',
        url: '/admin-purohidhars.php',
        data: { id },
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchPurohidhars();
        alert('Purohidhar deleted successfully');
      } else {
        alert(res.data.message || 'Failed to delete');
      }
    } catch (error) {
      console.error('Error deleting purohidhar:', error);
      alert('Failed to delete purohidhar');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      experience: '',
      specialty: '',
      languages: '',
      phone: '',
      email: '',
      rating: 4.5,
      description: '',
      experience_years: 0,
      location: '',
      available: 1
    });
    setEditing(null);
    setShowForm(false);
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
        <h1 className="mt-4">Manage Purohidhars</h1>
        <button 
          className="btn btn-warning" 
          onClick={() => setShowForm(!showForm)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          {showForm ? 'Cancel' : 'Add New Purohidhar'}
        </button>
      </div>

      {showForm && (
        <div className="card shadow mb-4">
          <div className="card-header">
            <h5 className="m-0">{editing ? 'Edit Purohidhar' : 'Add New Purohidhar'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone *</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Experience *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Specialty *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Languages *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Hindi, English, Sanskrit"
                    value={formData.languages}
                    onChange={(e) => setFormData({...formData, languages: e.target.value})}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Rating</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Experience Years</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({...formData, experience_years: parseInt(e.target.value)})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.available}
                    onChange={(e) => setFormData({...formData, available: parseInt(e.target.value)})}
                  >
                    <option value={1}>Available</option>
                    <option value={0}>Unavailable</option>
                  </select>
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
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
                  {editing ? 'Update' : 'Add'} Purohidhar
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
                  <th>Phone</th>
                  <th>Experience</th>
                  <th>Specialty</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {purohidhars.map((purohidhar) => (
                  <tr key={purohidhar.id}>
                    <td>{purohidhar.id}</td>
                    <td>
                      <strong>{purohidhar.name}</strong>
                      {purohidhar.email && (
                        <div className="small text-muted">{purohidhar.email}</div>
                      )}
                    </td>
                    <td>{purohidhar.phone}</td>
                    <td>{purohidhar.experience}</td>
                    <td>{purohidhar.specialty}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <span className="text-warning me-1">
                          {Array.from({length: 5}).map((_, i) => (
                            <i 
                              key={i} 
                              className={`bi bi-star${i < Math.floor(purohidhar.rating) ? '-fill' : ''}`}
                            ></i>
                          ))}
                        </span>
                        <span className="ms-1">{purohidhar.rating}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge bg-${purohidhar.available ? 'success' : 'secondary'}`}>
                        {purohidhar.available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button 
                          className="btn btn-outline-warning"
                          onClick={() => handleEdit(purohidhar)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => handleDelete(purohidhar.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {purohidhars.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-person-badge fs-1 text-muted mb-3"></i>
                <h5>No Purohidhars Found</h5>
                <p className="text-muted">Add your first purohidhar using the button above.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}