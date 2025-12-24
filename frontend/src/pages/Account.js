// pages/Account.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AccountNavbar from '../components/AccountNavbar';
import Footer from '../components/Footer';
import { API } from '../api/api';

export default function Account() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    totalSpent: 0,
    upcomingBookings: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const fetchDashboardData = async () => {
    try {
      const [bookingsRes, paymentsRes] = await Promise.all([
        API.get("/get-bookings.php", {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        API.get("/get-payments.php", {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      if (bookingsRes.data.success && paymentsRes.data.success) {
        const bookings = bookingsRes.data.bookings || [];
        const payments = paymentsRes.data.payments || [];
        
        // Calculate stats
        const totalBookings = bookings.length;
        const pendingBookings = bookings.filter(b => b.status === 'pending').length;
        const totalSpent = payments
          .filter(p => p.status === 'success')
          .reduce((sum, payment) => sum + parseFloat(payment.amount), 0);
        
        // Get upcoming bookings (next 7 days)
        const today = new Date();
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        
        const upcomingBookings = bookings
          .filter(b => {
            const bookingDate = new Date(b.booking_date);
            return bookingDate >= today && bookingDate <= nextWeek && b.status === 'confirmed';
          })
          .slice(0, 3); // Show only 3 upcoming

        setStats({
          totalBookings,
          pendingBookings,
          totalSpent,
          upcomingBookings
        });
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <AccountNavbar />
        <div className="container text-center py-5" style={{ minHeight: '60vh' }}>
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your dashboard...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <AccountNavbar />
      
      <div className="container py-5">
        {/* Welcome Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-warning bg-gradient text-dark">
              <div className="card-body">
                <h1 className="card-title">Welcome back, {user?.name || 'User'}! 🙏</h1>
                <p className="card-text">
                  Manage your rituals, bookings, and account settings from one place.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h2 className="display-4">{stats.totalBookings}</h2>
                <h5>Total Bookings</h5>
                <Link to="/my-bookings" className="btn btn-sm btn-outline-warning">
                  View All
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h2 className="display-4">{stats.pendingBookings}</h2>
                <h5>Pending</h5>
                <Link to="/my-bookings" className="btn btn-sm btn-outline-warning">
                  Check Status
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h2 className="display-4">₹{stats.totalSpent.toFixed(2)}</h2>
                <h5>Total Spent</h5>
                <Link to="/payments" className="btn btn-sm btn-outline-warning">
                  View Payments
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <h2 className="display-4">
                  {user?.completed_rituals || 0}
                </h2>
                <h5>Completed Rituals</h5>
                <Link to="/my-bookings" className="btn btn-sm btn-outline-warning">
                  View History
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mb-5">
          <div className="col-12">
            <h3 className="mb-4">Quick Actions</h3>
            <div className="row">
              <div className="col-md-3 mb-3">
                <Link to="/profile" className="card text-decoration-none">
                  <div className="card-body text-center">
                    <div className="display-4 mb-2">👤</div>
                    <h5>My Profile</h5>
                    <small className="text-muted">Update personal info</small>
                  </div>
                </Link>
              </div>
              
              <div className="col-md-3 mb-3">
                <Link to="/rituals" className="card text-decoration-none">
                  <div className="card-body text-center">
                    <div className="display-4 mb-2">🕯️</div>
                    <h5>Book Ritual</h5>
                    <small className="text-muted">Schedule new ritual</small>
                  </div>
                </Link>
              </div>
              
              <div className="col-md-3 mb-3">
                <Link to="/my-bookings" className="card text-decoration-none">
                  <div className="card-body text-center">
                    <div className="display-4 mb-2">📅</div>
                    <h5>My Bookings</h5>
                    <small className="text-muted">View all bookings</small>
                  </div>
                </Link>
              </div>
              
              <div className="col-md-3 mb-3">
                <Link to="/help-support" className="card text-decoration-none">
                  <div className="card-body text-center">
                    <div className="display-4 mb-2">🆘</div>
                    <h5>Help & Support</h5>
                    <small className="text-muted">Get assistance</small>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Bookings */}
        {stats.upcomingBookings.length > 0 && (
          <div className="row">
            <div className="col-12">
              <h3 className="mb-4">Upcoming Bookings</h3>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Ritual</th>
                      <th>Date & Time</th>
                      <th>Address</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.upcomingBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.ritual_name}</td>
                        <td>
                          {new Date(booking.booking_date).toLocaleDateString()} <br />
                          {booking.booking_time}
                        </td>
                        <td>
                          {booking.address}, {booking.city}
                        </td>
                        <td>
                          <span className={`badge bg-${booking.status === 'confirmed' ? 'success' : 'warning'}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <Link 
                            to="/my-bookings" 
                            className="btn btn-sm btn-outline-warning"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}