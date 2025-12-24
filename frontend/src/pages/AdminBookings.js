import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/admin-bookings.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.put('/admin-bookings.php', {
        id: bookingId,
        status: newStatus
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        fetchBookings();
        alert('Booking status updated successfully');
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Failed to update booking status');
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'pending': { class: 'bg-warning text-dark', icon: 'bi-clock' },
      'confirmed': { class: 'bg-success', icon: 'bi-check-circle' },
      'completed': { class: 'bg-info', icon: 'bi-check-all' },
      'cancelled': { class: 'bg-danger', icon: 'bi-x-circle' }
    };
    
    const config = statusConfig[status] || { class: 'bg-secondary', icon: 'bi-question-circle' };
    
    return (
      <span className={`badge ${config.class} px-3 py-2`}>
        <i className={`bi ${config.icon} me-1`}></i>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getStatusOptions = (currentStatus) => {
    const options = {
      'pending': ['confirmed', 'cancelled'],
      'confirmed': ['completed', 'cancelled'],
      'completed': [],
      'cancelled': ['confirmed']
    };
    
    return options[currentStatus] || [];
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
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
      <h1 className="mt-4">Booking Management</h1>
      
      {/* Stats Cards */}
      <div className="row mt-4">
        {Object.entries(stats).map(([key, value]) => (
          <div className="col-xl-3 col-md-6 mb-4" key={key}>
            <div className={`card border-left-${key === 'total' ? 'primary' : key === 'confirmed' ? 'success' : key === 'pending' ? 'warning' : 'info'} shadow h-100 py-2`}>
              <div className="card-body">
                <div className="row no-gutters align-items-center">
                  <div className="col mr-2">
                    <div className="text-xs fw-bold text-uppercase mb-1">
                      {key.charAt(0).toUpperCase() + key.slice(1)} Bookings
                    </div>
                    <div className="h5 mb-0 fw-bold text-gray-800">{value}</div>
                  </div>
                  <div className="col-auto">
                    <i className={`bi bi-calendar${key === 'total' ? '' : '-check'} fa-2x text-gray-300`}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="m-0 fw-bold text-gray-800">All Bookings</h6>
            
            <div className="d-flex gap-3">
              <select 
                className="form-select form-select-sm"
                style={{ width: '200px' }}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Bookings</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              
              <button className="btn btn-sm btn-warning" onClick={fetchBookings}>
                <i className="bi bi-arrow-clockwise"></i> Refresh
              </button>
            </div>
          </div>
        </div>
        
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User Details</th>
                  <th>Ritual Details</th>
                  <th>Date & Time</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>
                      <div>
                        <strong>#{booking.id}</strong>
                        <div className="small text-muted">
                          Ref: {booking.booking_ref}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{booking.user_name || 'Unknown User'}</strong>
                        <div className="small text-muted">
                          {booking.user_email || 'No email'}
                        </div>
                        <div className="small text-muted">
                          {booking.user_phone || 'No phone'}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{booking.ritual_name || 'Unknown Ritual'}</strong>
                        <div className="small text-muted">
                          ₹{booking.ritual_price || booking.amount}
                        </div>
                        {booking.purohidhar_name && (
                          <div className="small">
                            <i className="bi bi-person-badge text-warning me-1"></i>
                            {booking.purohidhar_name}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div>
                        {formatDate(booking.booking_date)}
                        <div className="small text-muted">
                          {booking.time_slot || 'No time slot'}
                        </div>
                        <div className="small text-muted">
                          Created: {new Date(booking.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong className="text-success">₹{parseFloat(booking.amount || 0).toFixed(2)}</strong>
                    </td>
                    <td>
                      {getStatusBadge(booking.status)}
                    </td>
                    <td>
                      <div className="dropdown">
                        <button 
                          className="btn btn-sm btn-outline-warning dropdown-toggle"
                          type="button"
                          data-bs-toggle="dropdown"
                        >
                          Actions
                        </button>
                        <ul className="dropdown-menu">
                          <li>
                            <button 
                              className="dropdown-item"
                              onClick={() => setSelectedBooking(booking)}
                            >
                              <i className="bi bi-eye me-2"></i>
                              View Details
                            </button>
                          </li>
                          
                          {getStatusOptions(booking.status).map((statusOption) => (
                            <li key={statusOption}>
                              <button 
                                className="dropdown-item"
                                onClick={() => handleStatusChange(booking.id, statusOption)}
                              >
                                <i className="bi bi-arrow-right me-2"></i>
                                Mark as {statusOption}
                              </button>
                            </li>
                          ))}
                          
                          <li><hr className="dropdown-divider" /></li>
                          <li>
                            <a 
                              href={`/booking/${booking.id}/receipt`}
                              className="dropdown-item"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className="bi bi-receipt me-2"></i>
                              Generate Receipt
                            </a>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredBookings.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-calendar-x fs-1 text-muted mb-3"></i>
                <h5>No Bookings Found</h5>
                <p className="text-muted">No bookings match your filter criteria.</p>
                <button 
                  className="btn btn-warning"
                  onClick={() => setFilter('all')}
                >
                  Show All Bookings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Booking Details</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setSelectedBooking(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="text-muted">User Information</h6>
                    <p>
                      <strong>Name:</strong> {selectedBooking.user_name}<br/>
                      <strong>Email:</strong> {selectedBooking.user_email}<br/>
                      <strong>Phone:</strong> {selectedBooking.user_phone || 'N/A'}<br/>
                      <strong>User ID:</strong> {selectedBooking.user_id}
                    </p>
                  </div>
                  <div className="col-md-6">
                    <h6 className="text-muted">Booking Information</h6>
                    <p>
                      <strong>Booking ID:</strong> {selectedBooking.id}<br/>
                      <strong>Reference:</strong> {selectedBooking.booking_ref}<br/>
                      <strong>Status:</strong> {getStatusBadge(selectedBooking.status)}<br/>
                      <strong>Created:</strong> {new Date(selectedBooking.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <hr />
                
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="text-muted">Ritual Details</h6>
                    <p>
                      <strong>Ritual:</strong> {selectedBooking.ritual_name}<br/>
                      <strong>Price:</strong> ₹{selectedBooking.ritual_price || selectedBooking.amount}<br/>
                      <strong>Booked Amount:</strong> ₹{selectedBooking.amount}
                    </p>
                  </div>
                  <div className="col-md-6">
                    <h6 className="text-muted">Schedule</h6>
                    <p>
                      <strong>Date:</strong> {formatDate(selectedBooking.booking_date)}<br/>
                      <strong>Time Slot:</strong> {selectedBooking.time_slot || 'N/A'}<br/>
                      <strong>Location:</strong> {selectedBooking.location || 'Not specified'}
                    </p>
                  </div>
                </div>
                
                <hr />
                
                <div className="row">
                  <div className="col-12">
                    <h6 className="text-muted">Payment Information</h6>
                    <p>
                      <strong>Payment Status:</strong> {selectedBooking.payment_status || 'N/A'}<br/>
                      <strong>Payment Method:</strong> {selectedBooking.payment_method || 'N/A'}<br/>
                      <strong>Payment Reference:</strong> {selectedBooking.payment_ref || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setSelectedBooking(null)}
                >
                  Close
                </button>
                <button 
                  type="button" 
                  className="btn btn-warning"
                  onClick={() => {
                    window.open(`/admin/booking/${selectedBooking.id}/receipt`, '_blank');
                    setSelectedBooking(null);
                  }}
                >
                  <i className="bi bi-printer me-1"></i>
                  Print Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}