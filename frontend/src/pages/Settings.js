// pages/Settings.js
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Settings() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    bookingUpdates: true,
    promotional: false
  });

  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <>
      <Navbar />
      
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Settings Menu</h5>
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <button className="nav-link active text-start btn btn-link p-0 mb-2">
                      🔔 Notifications
                    </button>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link text-start btn btn-link p-0 mb-2">
                      🔒 Privacy
                    </button>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link text-start btn btn-link p-0 mb-2">
                      🗑️ Delete Account
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="col-md-9">
            <h1 className="mb-4">Account Settings</h1>
            
            {/* Notifications Settings */}
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title mb-4">🔔 Notification Preferences</h5>
                
                <div className="form-check form-switch mb-3">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="emailNotifications" 
                    checked={notifications.email}
                    onChange={() => handleNotificationChange('email')}
                  />
                  <label className="form-check-label" htmlFor="emailNotifications">
                    Email Notifications
                  </label>
                  <small className="d-block text-muted">Receive updates via email</small>
                </div>
                
                <div className="form-check form-switch mb-3">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="smsNotifications" 
                    checked={notifications.sms}
                    onChange={() => handleNotificationChange('sms')}
                  />
                  <label className="form-check-label" htmlFor="smsNotifications">
                    SMS Notifications
                  </label>
                  <small className="d-block text-muted">Receive SMS alerts</small>
                </div>
                
                <div className="form-check form-switch mb-3">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="bookingUpdates" 
                    checked={notifications.bookingUpdates}
                    onChange={() => handleNotificationChange('bookingUpdates')}
                  />
                  <label className="form-check-label" htmlFor="bookingUpdates">
                    Booking Updates
                  </label>
                  <small className="d-block text-muted">Get updates about your bookings</small>
                </div>
                
                <div className="form-check form-switch mb-3">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="promotional" 
                    checked={notifications.promotional}
                    onChange={() => handleNotificationChange('promotional')}
                  />
                  <label className="form-check-label" htmlFor="promotional">
                    Promotional Offers
                  </label>
                  <small className="d-block text-muted">Receive special offers and discounts</small>
                </div>
                
                <button className="btn btn-warning" onClick={handleSave}>
                  Save Preferences
                </button>
              </div>
            </div>
            
            {/* Account Info */}
            <div className="card">
              <div className="card-body">
                <h5 className="card-title mb-4">📋 Account Information</h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Account Status</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={user?.status === 'active' ? 'Active ✅' : 'Inactive ❌'} 
                      readOnly 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Member Since</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'} 
                      readOnly 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}