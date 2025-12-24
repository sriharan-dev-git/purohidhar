import React, { useState, useEffect } from 'react';
import { API } from '../api/api';

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await API.get('/admin-payments.php', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setPayments(res.data.payments || []);
      }
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter(payment => {
    if (filter === 'all') return true;
    return payment.status === filter;
  }).filter(payment => {
    if (!dateRange.start && !dateRange.end) return true;
    
    const paymentDate = new Date(payment.created_at);
    const startDate = dateRange.start ? new Date(dateRange.start) : null;
    const endDate = dateRange.end ? new Date(dateRange.end) : null;
    
    if (startDate && paymentDate < startDate) return false;
    if (endDate && paymentDate > endDate) return false;
    
    return true;
  });

  const totalRevenue = filteredPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0);

  const stats = {
    total: filteredPayments.length,
    completed: filteredPayments.filter(p => p.status === 'completed').length,
    pending: filteredPayments.filter(p => p.status === 'pending').length,
    failed: filteredPayments.filter(p => p.status === 'failed').length
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      'upi': '📱',
      'card': '💳',
      'netbanking': '🏦',
      'cash': '💰',
      'credit_card': '💳',
      'debit_card': '💳',
      'net_banking': '🏦'
    };
    return icons[method?.toLowerCase()] || '💳';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'completed': { class: 'bg-success', text: 'Completed' },
      'success': { class: 'bg-success', text: 'Success' },
      'pending': { class: 'bg-warning', text: 'Pending' },
      'failed': { class: 'bg-danger', text: 'Failed' },
      'cancelled': { class: 'bg-secondary', text: 'Cancelled' }
    };
    
    const config = statusConfig[status] || { class: 'bg-secondary', text: status };
    return <span className={`badge ${config.class}`}>{config.text}</span>;
  };

  const exportToCSV = () => {
    const headers = ['Payment ID', 'Transaction ID', 'User', 'Booking', 'Amount', 'Method', 'Status', 'Date'];
    const csvData = filteredPayments.map(p => [
      p.id,
      p.payment_ref,
      p.user_name || 'N/A',
      p.booking_ref || 'N/A',
      `₹${p.amount}`,
      p.payment_method,
      p.status,
      new Date(p.created_at).toLocaleString()
    ]);
    
    let csvContent = headers.join(',') + '\n';
    csvData.forEach(row => {
      csvContent += row.map(cell => `"${cell}"`).join(',') + '\n';
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payments_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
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
      <h1 className="mt-4">Payment Management</h1>
      
      {/* Stats Cards */}
      <div className="row mt-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-primary shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Total Payments</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.total}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-credit-card fa-2x text-gray-300"></i>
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
                  <div className="text-xs fw-bold text-uppercase mb-1">Completed</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.completed}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-check-circle fa-2x text-gray-300"></i>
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
                  <div className="text-xs fw-bold text-uppercase mb-1">Pending</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">{stats.pending}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-clock fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-left-danger shadow h-100 py-2">
            <div className="card-body">
              <div className="row no-gutters align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-uppercase mb-1">Total Revenue</div>
                  <div className="h5 mb-0 fw-bold text-gray-800">₹{totalRevenue.toFixed(2)}</div>
                </div>
                <div className="col-auto">
                  <i className="bi bi-cash-stack fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <h6 className="m-0 fw-bold text-gray-800">Payment History</h6>
            
            <div className="d-flex gap-3 flex-wrap">
              <div>
                <label className="form-label small">Status Filter</label>
                <select 
                  className="form-select form-select-sm"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Payments</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              
              <div>
                <label className="form-label small">From Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                />
              </div>
              
              <div>
                <label className="form-label small">To Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                  min={dateRange.start}
                />
              </div>
              
              <div className="d-flex align-items-end">
                <button className="btn btn-sm btn-outline-warning" onClick={() => setDateRange({start: '', end: ''})}>
                  Clear Dates
                </button>
              </div>
              
              <div className="d-flex align-items-end">
                <button className="btn btn-sm btn-success" onClick={exportToCSV}>
                  <i className="bi bi-download me-1"></i>
                  Export CSV
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Transaction</th>
                  <th>User</th>
                  <th>Booking</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td>#{payment.id}</td>
                    <td>
                      <code className="bg-light p-1 rounded">
                        {payment.payment_ref || 'N/A'}
                      </code>
                    </td>
                    <td>
                      <div>
                        <strong>{payment.user_name || 'Unknown'}</strong>
                        <div className="small text-muted">
                          {payment.user_email || 'No email'}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{payment.ritual_name || 'Ritual'}</strong>
                        <div className="small text-muted">
                          Ref: {payment.booking_ref || 'N/A'}
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong className="text-success">₹{parseFloat(payment.amount || 0).toFixed(2)}</strong>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <span className="me-2 fs-5">
                          {getPaymentMethodIcon(payment.payment_method)}
                        </span>
                        <div>
                          {payment.payment_method?.replace('_', ' ').toUpperCase() || 'N/A'}
                        </div>
                      </div>
                    </td>
                    <td>{getStatusBadge(payment.status)}</td>
                    <td>
                      {new Date(payment.created_at).toLocaleDateString()}
                      <div className="small text-muted">
                        {new Date(payment.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-warning">
                        <i className="bi bi-receipt"></i> Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredPayments.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-credit-card fs-1 text-muted mb-3"></i>
                <h5>No Payments Found</h5>
                <p className="text-muted">No payments match your filter criteria.</p>
                <button 
                  className="btn btn-warning"
                  onClick={() => {
                    setFilter('all');
                    setDateRange({start: '', end: ''});
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}