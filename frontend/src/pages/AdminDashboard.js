import React, { useState, useEffect } from 'react';
import { useNavigate, Link, Routes, Route } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import { API } from '../api/api';
import AdminPurohidhars from './AdminPurohidhars';
import AdminRituals from './AdminRituals';
import AdminUsers from './AdminUsers';
import AdminPayments from './AdminPayments';
import AdminBookings from './AdminBookings';
import AdminUsersManagement from './AdminUsersManagement';
// Dashboard Stats Component
function DashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/admin-dashboard-stats.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setStats(res.data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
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

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats?.total_bookings || 0,
      icon: 'bi-calendar-check',
      color: 'primary',
      link: '/admin/bookings'
    },
    {
      title: 'Total Users',
      value: stats?.total_users || 0,
      icon: 'bi-people',
      color: 'success',
      link: '/admin/users'
    },
    {
      title: 'Purohidhars',
      value: stats?.total_purohidhars || 0,
      icon: 'bi-person-badge',
      color: 'warning',
      link: '/admin/purohidhars'
    },
    {
      title: 'Total Revenue',
      value: `₹${stats?.total_revenue || 0}`,
      icon: 'bi-cash-stack',
      color: 'info',
      link: '/admin/payments'
    }
  ];

  return (
    <div className="container-fluid px-4">
      <h1 className="mt-4">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="row mt-4">
        {statCards.map((stat, index) => (
          <div className="col-xl-3 col-md-6 mb-4" key={index}>
            <div className={`card border-left-${stat.color} shadow h-100 py-2`}>
              <div className="card-body">
                <div className="row no-gutters align-items-center">
                  <div className="col mr-2">
                    <div className="text-xs fw-bold text-uppercase mb-1">
                      {stat.title}
                    </div>
                    <div className="h5 mb-0 fw-bold text-gray-800">
                      {stat.value}
                    </div>
                  </div>
                  <div className="col-auto">
                    <i className={`bi ${stat.icon} fa-2x text-gray-300`}></i>
                  </div>
                </div>
              </div>
              <div className="card-footer bg-transparent">
                <Link to={stat.link} className="text-decoration-none small">
                  View Details <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="card shadow mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h6 className="m-0 fw-bold text-gray-800">Recent Bookings</h6>
          <Link to="/admin/bookings" className="btn btn-sm btn-warning">
            View All
          </Link>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Booking Ref</th>
                  <th>User</th>
                  <th>Ritual</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recent_bookings?.map((booking) => (
                  <tr key={booking.id}>
                    <td>
                      <code>{booking.booking_ref}</code>
                    </td>
                    <td>{booking.user_name}</td>
                    <td>{booking.ritual_name}</td>
                    <td>
                      {new Date(booking.booking_date).toLocaleDateString()}
                      <br />
                      <small className="text-muted">{booking.time_slot}</small>
                    </td>
                    <td className="fw-bold">₹{booking.amount}</td>
                    <td>
                      <span className={`badge bg-${booking.status === 'confirmed' ? 'success' : 'warning'}`}>
                        {booking.status}
                      </span>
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

// Main Admin Dashboard Component
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('admin_token');
    const adminInfo = localStorage.getItem('admin_info');
    
    if (!token || !adminInfo) {
      navigate('/admin/login');
      return;
    }
    
    setAdmin(JSON.parse(adminInfo));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_info');
    navigate('/admin/login');
  };

  if (!admin) {
    return null;
  }

  return (
    <div className="d-flex" id="wrapper">
      <AdminNavbar onLogout={handleLogout} admin={admin} />
      
      <div id="page-content-wrapper">
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-3 px-4">
          <div className="container-fluid">
            <button className="btn btn-warning" id="sidebarToggle">
              <i className="bi bi-list"></i>
            </button>
            
            <div className="navbar-nav ms-auto">
              <div className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="bi bi-person-circle me-2"></i>
                  {admin.full_name || admin.username}
                </a>
                <div className="dropdown-menu dropdown-menu-end">
                  <button className="dropdown-item" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="container-fluid px-4">
          <Routes>
            <Route path="/" element={<DashboardStats />} />
            <Route path="/purohidhars" element={<AdminPurohidhars />} />
            <Route path="/rituals" element={<AdminRituals />} />
            <Route path="/bookings" element={<AdminBookings />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/payments" element={<AdminPayments />} />
            <Route path="/admins" element={<AdminUsersManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}