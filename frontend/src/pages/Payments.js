// pages/Payments.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API } from '../api/api';

export default function Payments() {
  const { token } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    fetchPayments();
  }, [token]);

  const fetchPayments = async () => {
    try {
      const res = await API.get("/get-payments.php", {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setPayments(res.data.payments || []);
        
        // Calculate total amount
        const total = res.data.payments
          .filter(p => p.status === 'success')
          .reduce((sum, payment) => sum + parseFloat(payment.amount), 0);
        setTotalAmount(total);
      } else {
        console.error("Failed to fetch payments:", res.data.message);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      'credit_card': '💳',
      'debit_card': '💳',
      'upi': '📱',
      'net_banking': '🏦',
      'cash': '💰'
    };
    return icons[method] || '💳';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'success': { class: 'bg-success', text: 'Success' },
      'failed': { class: 'bg-danger', text: 'Failed' },
      'pending': { class: 'bg-warning text-dark', text: 'Pending' }
    };
    
    const config = statusConfig[status] || { class: 'bg-secondary', text: status };
    
    return (
      <span className={`badge ${config.class} px-3 py-2`}>
        {config.text}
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
          <p className="mt-3">Loading payment history...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-md-8">
            <h1 className="fw-bold mb-2">Payment History</h1>
            <p className="text-muted">
              Total {payments.length} payment{payments.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <div className="col-md-4">
            <div className="card bg-warning text-dark">
              <div className="card-body text-center">
                <h6 className="card-title">Total Amount Paid</h6>
                <h2 className="fw-bold">₹{totalAmount.toFixed(2)}</h2>
              </div>
            </div>
          </div>
        </div>

        {payments.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-4 mb-3">💳</div>
            <h3>No Payments Yet</h3>
            <p className="text-muted mb-4">
              You haven't made any payments yet. Payments will appear here after booking rituals.
            </p>
            <a href="/rituals" className="btn btn-warning btn-lg">
              Book a Ritual
            </a>
          </div>
        ) : (
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Ritual</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Transaction ID</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id}>
                        <td>
                          {new Date(payment.payment_date).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                          <br />
                          <small className="text-muted">
                            {new Date(payment.payment_date).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </small>
                        </td>
                        <td>
                          <strong>{payment.ritual_name || 'Ritual'}</strong>
                          {payment.booking_date && (
                            <div>
                              <small className="text-muted">
                                Booking: {new Date(payment.booking_date).toLocaleDateString()}
                              </small>
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-2 fs-5">
                              {getPaymentMethodIcon(payment.payment_method)}
                            </span>
                            <div>
                              {payment.payment_method.replace('_', ' ').toUpperCase()}
                            </div>
                          </div>
                        </td>
                        <td>
                          <strong className="fs-5">₹{parseFloat(payment.amount).toFixed(2)}</strong>
                        </td>
                        <td>{getStatusBadge(payment.status)}</td>
                        <td>
                          <code className="bg-light p-1 rounded">
                            {payment.transaction_id || 'N/A'}
                          </code>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline-warning">
                            Download Receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Payment Summary Stats */}
        {payments.length > 0 && (
          <div className="row mt-5">
            <div className="col-md-4 mb-3">
              <div className="card border-0 bg-light">
                <div className="card-body text-center">
                  <h2 className="display-6 text-success">
                    {payments.filter(p => p.status === 'success').length}
                  </h2>
                  <h6>Successful Payments</h6>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card border-0 bg-light">
                <div className="card-body text-center">
                  <h2 className="display-6 text-warning">
                    {payments.filter(p => p.status === 'pending').length}
                  </h2>
                  <h6>Pending Payments</h6>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card border-0 bg-light">
                <div className="card-body text-center">
                  <h2 className="display-6 text-danger">
                    {payments.filter(p => p.status === 'failed').length}
                  </h2>
                  <h6>Failed Payments</h6>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}