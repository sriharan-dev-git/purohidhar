// pages/MyBookings.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API } from '../api/api';

export default function MyBookings() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, confirmed, completed

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/get-bookings.php", {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      } else {
        console.error("Failed to fetch bookings:", res.data.message);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === filter);

  const getStatusBadge = (status) => {
    const statusConfig = {
      'pending': { class: 'bg-warning text-dark', icon: '⏳' },
      'confirmed': { class: 'bg-success', icon: '✅' },
      'completed': { class: 'bg-primary', icon: '🎉' },
      'cancelled': { class: 'bg-danger', icon: '❌' }
    };
    
    const config = statusConfig[status] || { class: 'bg-secondary', icon: '❓' };
    
    return (
      <span className={`badge ${config.class} px-3 py-2`}>
        {config.icon} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container text-center py-5" style={{ minHeight: '60vh' }}>
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your bookings...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fw-bold mb-2">My Bookings</h1>
            <p className="text-muted">
              Total: {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link to="/rituals" className="btn btn-warning">
            🕯️ Book New Ritual
          </Link>
        </div>

        {/* Filter Buttons */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="btn-group" role="group">
              <button 
                type="button" 
                className={`btn ${filter === 'all' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setFilter('all')}
              >
                All ({bookings.length})
              </button>
              <button 
                type="button" 
                className={`btn ${filter === 'pending' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setFilter('pending')}
              >
                Pending ({bookings.filter(b => b.status === 'pending').length})
              </button>
              <button 
                type="button" 
                className={`btn ${filter === 'confirmed' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setFilter('confirmed')}
              >
                Confirmed ({bookings.filter(b => b.status === 'confirmed').length})
              </button>
              <button 
                type="button" 
                className={`btn ${filter === 'completed' ? 'btn-warning' : 'btn-outline-warning'}`}
                onClick={() => setFilter('completed')}
              >
                Completed ({bookings.filter(b => b.status === 'completed').length})
              </button>
            </div>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-4 mb-3">
              {filter === 'all' ? '📅' : 
               filter === 'pending' ? '⏳' : 
               filter === 'confirmed' ? '✅' : '🎉'}
            </div>
            <h3>No {filter === 'all' ? '' : filter} bookings found</h3>
            <p className="text-muted mb-4">
              {filter === 'all' 
                ? "You haven't made any bookings yet." 
                : `You don't have any ${filter} bookings.`}
            </p>
            <Link to="/rituals" className="btn btn-warning btn-lg">
              Book Your First Ritual
            </Link>
          </div>
        ) : (
          <div className="row">
            {filteredBookings.map((booking) => (
              <div className="col-md-6 mb-4" key={booking.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="card-title mb-0">{booking.ritual_name}</h5>
                      {getStatusBadge(booking.status)}
                    </div>
                    
                    <div className="mb-3">
                      <p className="text-muted small mb-2">
                        {booking.ritual_description?.substring(0, 100)}...
                      </p>
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">📅</span>
                        <strong>Date:</strong>
                        <span className="ms-2">
                          {new Date(booking.booking_date).toLocaleDateString('en-IN', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">🕒</span>
                        <strong>Time:</strong>
                        <span className="ms-2">{booking.booking_time}</span>
                      </div>
                      {booking.purohidhar_name && (
                        <div className="d-flex align-items-center mb-2">
                          <span className="me-2">👳</span>
                          <strong>Purohidhar:</strong>
                          <span className="ms-2">{booking.purohidhar_name}</span>
                        </div>
                      )}
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">💰</span>
                        <strong>Amount:</strong>
                        <span className="ms-2">₹{parseFloat(booking.amount).toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <h6 className="fw-bold">📍 Address:</h6>
                      <p className="mb-0">{booking.address}</p>
                      <small className="text-muted">
                        {booking.city}, {booking.state} - {booking.pincode}
                      </small>
                    </div>
                    
                    <div className="mt-3">
                      <button className="btn btn-outline-warning btn-sm me-2">
                        View Details
                      </button>
                      {booking.status === 'pending' && (
                        <button className="btn btn-danger btn-sm">
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}