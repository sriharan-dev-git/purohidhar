// pages/Profile.js
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import AccountNavbar from "../components/AccountNavbar";
import Footer from "../components/Footer";

export default function Profile() {
  const { user, updateProfile, loading: authLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [saving, setSaving] = useState(false);

  // Initialize form data when user loads
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        dob: user.dob || "",
        gender: user.gender || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        pincode: user.pincode || "",
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    const result = await updateProfile(formData);
    
    if (result.success) {
      alert("Profile updated successfully!");
      setIsEditing(false);
    } else {
      alert(result.message || "Failed to update profile");
    }
    
    setSaving(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (authLoading) {
    return (
      <>
        <AccountNavbar />
        <div className="container text-center py-5" style={{ minHeight: "60vh" }}>
          <div className="spinner-border text-warning" style={{ width: "3rem", height: "3rem" }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your profile...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <AccountNavbar />
        <div className="container py-5" style={{ minHeight: "70vh" }}>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card shadow-sm border-0 py-5">
                <div className="card-body text-center">
                  <div className="display-4 mb-3">😕</div>
                  <h3 className="fw-bold mb-3">Profile Not Found</h3>
                  <p className="text-muted mb-4">
                    We couldn't load your profile information.
                  </p>
                  <button 
                    className="btn btn-warning px-4"
                    onClick={() => window.location.reload()}
                  >
                    Refresh Page
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Format date for input field
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  return (
    <>
      <AccountNavbar />
      
      <div className="container py-5">
        <div className="row">
          {/* Left Sidebar - Profile Summary */}
          <div className="col-lg-4 mb-4">
            <div className="card shadow-sm border-0 sticky-top" style={{ top: "100px" }}>
              <div className="card-body text-center p-4">
                {/* Profile Picture */}
                <div className="mb-4">
                  <div className="profile-pic mx-auto mb-3">
                    <div className="profile-initials">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                  </div>
                  <h4 className="fw-bold mb-1">{user.name || "User"}</h4>
                  <p className="text-muted mb-3">{user.email || "No email"}</p>
                  <div className="badge bg-warning text-dark px-3 py-2">
                    🏆 {user.status === 'active' ? 'Active Member' : 'Inactive'}
                  </div>
                </div>

                {/* Stats */}
                <div className="row text-center border-top pt-4">
                  <div className="col-6">
                    <div className="fw-bold fs-4">
                      {user.total_bookings || 0}
                    </div>
                    <small className="text-muted">Bookings</small>
                  </div>
                  <div className="col-6">
                    <div className="fw-bold fs-4">
                      {user.completed_rituals || 0}
                    </div>
                    <small className="text-muted">Completed</small>
                  </div>
                </div>

                {/* Member Since */}
                <div className="mt-3 pt-3 border-top">
                  <small className="text-muted">Member Since</small>
                  <div className="fw-bold">
                    {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-4">
                  <button 
                    className="btn btn-warning w-100 mb-2" 
                    onClick={() => setIsEditing(!isEditing)}
                    disabled={saving}
                  >
                    {isEditing ? "Cancel Edit" : "✎ Edit Profile"}
                  </button>
                  <button 
                    className="btn btn-outline-warning w-100"
                    onClick={() => window.location.href = "/my-bookings"}
                  >
                    📅 View Bookings
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Form */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold mb-0">Personal Information</h4>
                  <span className="badge bg-light text-dark">
                    📅 Last updated: {user.updated_at ? new Date(user.updated_at).toLocaleDateString() : 'Never'}
                  </span>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    {/* Personal Details */}
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Email Address *</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Phone Number</label>
                      <div className="input-group">
                        <span className="input-group-text">+91</span>
                        <input
                          type="tel"
                          className="form-control"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={!isEditing}
                          maxLength="10"
                          pattern="[0-9]{10}"
                          placeholder="10-digit number"
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Date of Birth</label>
                      <input
                        type="date"
                        className="form-control"
                        name="dob"
                        value={formatDateForInput(formData.dob)}
                        onChange={handleChange}
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Gender</label>
                      <select
                        className="form-select"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        disabled={!isEditing}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Address Details */}
                    <div className="col-12 mt-4">
                      <h6 className="fw-bold border-bottom pb-2">Address Details</h6>
                    </div>
                    
                    <div className="col-12 mb-3">
                      <label className="form-label fw-bold">Full Address</label>
                      <textarea
                        className="form-control"
                        name="address"
                        rows="3"
                        value={formData.address}
                        onChange={handleChange}
                        disabled={!isEditing}
                        placeholder="House no, Street, Area, Landmark"
                      />
                    </div>
                    
                    <div className="col-md-4 mb-3">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="col-md-4 mb-3">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className="form-control"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Pincode</label>
                      <input
                        type="text"
                        className="form-control"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        disabled={!isEditing}
                        maxLength="6"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  {isEditing && (
                    <div className="mt-4 pt-4 border-top">
                      <div className="d-flex gap-3">
                        <button 
                          type="submit" 
                          className="btn btn-warning px-4"
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                              Saving...
                            </>
                          ) : (
                            '💾 Save Changes'
                          )}
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-outline-secondary"
                          onClick={() => {
                            setIsEditing(false);
                            // Reset form to original user data
                            setFormData({
                              name: user.name || "",
                              email: user.email || "",
                              phone: user.phone || "",
                              dob: user.dob || "",
                              gender: user.gender || "",
                              address: user.address || "",
                              city: user.city || "",
                              state: user.state || "",
                              pincode: user.pincode || "",
                            });
                          }}
                          disabled={saving}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </form>

                {/* Account Info Section (Read-only) */}
                <div className="mt-5 pt-4 border-top">
                  <h5 className="fw-bold mb-4">📋 Account Information</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">Account Status</h6>
                          <p className={user.status === 'active' ? 'text-success mb-1' : 'text-danger mb-1'}>
                            {user.status === 'active' ? '✅ Active' : '❌ Inactive'}
                          </p>
                          <small className="text-muted">Your account status</small>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">Member Since</h6>
                          <p className="mb-1">
                            {user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            }) : 'N/A'}
                          </p>
                          <small className="text-muted">Account creation date</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Help & Support Section */}
                <div className="mt-5 pt-4 border-top">
                  <h5 className="fw-bold mb-4">🆘 Help & Support</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">📞 Contact Support</h6>
                          <p className="text-muted small">Get help with your account or bookings</p>
                          <a href="tel:+911234567890" className="btn btn-outline-warning btn-sm">
                            Call: +91 1234567890
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">✉️ Email Support</h6>
                          <p className="text-muted small">Send us an email for assistance</p>
                          <a href="mailto:support@purohidhar.com" className="btn btn-outline-warning btn-sm">
                            Email: support@purohidhar.com
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">📋 FAQ</h6>
                          <p className="text-muted small">Find answers to common questions</p>
                          <button className="btn btn-outline-warning btn-sm">
                            View FAQ
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <h6 className="fw-bold">🔄 Report Issue</h6>
                          <p className="text-muted small">Report technical issues or bugs</p>
                          <button className="btn btn-outline-warning btn-sm">
                            Report Issue
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style jsx="true">{`
        .profile-pic {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #ffc107, #ff9800);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin: 0 auto;
        }
        
        .profile-initials {
          font-size: 48px;
          color: white;
          font-weight: bold;
        }
        
        .sticky-top {
          position: sticky;
          z-index: 1;
        }
        
        .card {
          border-radius: 15px;
          overflow: hidden;
          transition: transform 0.3s;
        }
        
        .card:hover {
          transform: translateY(-5px);
        }
        
        .form-control:disabled,
        .form-select:disabled {
          background-color: #f8f9fa;
          cursor: not-allowed;
        }
        
        .btn-warning {
          background: linear-gradient(135deg, #ffc107, #ff9800);
          border: none;
          color: #000;
          font-weight: 500;
        }
        
        .btn-warning:hover:not(:disabled) {
          background: linear-gradient(135deg, #ff9800, #f57c00);
          transform: translateY(-2px);
        }
        
        .btn-warning:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        @media (max-width: 768px) {
          .sticky-top {
            position: static;
          }
          
          .profile-pic {
            width: 100px;
            height: 100px;
          }
          
          .profile-initials {
            font-size: 36px;
          }
        }
      `}</style>
    </>
  );
}