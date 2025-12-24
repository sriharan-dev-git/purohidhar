// pages/Booking.js
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { API } from "../api/api";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, loading: authLoading } = useAuth();

  const [ritual, setRitual] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    booking_date: "",
    time_slot: "",
    custom_time: "",
    location: "",
    name: "",
    email: "",
    phone: ""
  });

  const timeSlots = [
    { label: "Early Morning", time: "6:00 AM - 8:00 AM", icon: "🌅" },
    { label: "Morning", time: "8:30 AM - 10:30 AM", icon: "☀️" },
    { label: "Noon", time: "11:00 AM - 1:00 PM", icon: "🌤️" },
    { label: "Evening", time: "3:00 PM - 5:00 PM", icon: "🌇" },
    { label: "Night", time: "6:00 PM - 8:00 PM", icon: "🌙" },
    { label: "Custom Time", time: "custom", icon: "⏰" },
  ];

  useEffect(() => {
    if (authLoading) return;
    
    if (!isAuthenticated) {
      sessionStorage.setItem("redirectAfterLogin", `/booking/${id}`);
      navigate("/login");
      return;
    }

    const fetchRitual = async () => {
      try {
        console.log(`Fetching ritual ID: ${id}`);
        
        // Try multiple API endpoints
        let res;
        let endpoints = [
          `/get-rituals-by-id.php?id=${id}`,
          `/get-ritual.php?id=${id}`,
          `/get-rituals.php?id=${id}`
        ];
        
        let success = false;
        for (let endpoint of endpoints) {
          try {
            res = await API.get(endpoint);
            console.log(`Tried ${endpoint}:`, res.data);
            
            if (res.data && (res.data.success || res.data.ritual)) {
              const ritualData = res.data.ritual || res.data;
              if (ritualData) {
                console.log("Found ritual:", ritualData);
                setRitual({
                  ...ritualData,
                  price: parseFloat(ritualData.price) || 0
                });
                success = true;
                break;
              }
            }
          } catch (err) {
            console.log(`Endpoint ${endpoint} failed:`, err.message);
            continue;
          }
        }
        
        if (!success) {
          setError("Ritual not found in database");
          alert("Ritual not found. Please select a valid ritual.");
          navigate("/rituals");
        }
      } catch (error) {
        console.error("Error in fetchRitual:", error);
        setError("Failed to load ritual from database");
        alert("Database connection error. Please try again.");
        navigate("/rituals");
      } finally {
        setLoading(false);
      }
    };

    fetchRitual();
  }, [id, navigate, isAuthenticated, authLoading]);

  // Initialize form with user data when user is available
  useEffect(() => {
    if (user && isAuthenticated) {
      setForm(prev => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || ""
      }));
    }
  }, [user, isAuthenticated]);

  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\D/g, ''));
  };

  const submitBooking = async () => {
    if (!isAuthenticated) {
      alert("Please login to book a ritual.");
      navigate("/login");
      return;
    }

    // Validation
    const errors = [];
    
    if (!form.booking_date) {
      errors.push("Please select a date");
    }
    
    if (!form.time_slot) {
      errors.push("Please select a time slot");
    }
    
    if (form.time_slot === "custom" && !form.custom_time) {
      errors.push("Please enter custom time");
    }
    
    if (!form.location.trim()) {
      errors.push("Please enter location details");
    }
    
    if (!form.name.trim()) {
      errors.push("Please enter your name");
    }
    
    if (!form.email.trim()) {
      errors.push("Please enter your email");
    } else if (!validateEmail(form.email)) {
      errors.push("Please enter a valid email address");
    }
    
    if (!form.phone.trim()) {
      errors.push("Please enter your phone number");
    } else if (!validatePhone(form.phone)) {
      errors.push("Please enter a valid 10-digit phone number");
    }

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    const selectedTime = form.time_slot === "custom" ? form.custom_time : form.time_slot;

    try {
      const bookingData = {
        ritual_id: id,
        ritual_name: ritual.name,
        booking_date: form.booking_date,
        time_slot: selectedTime,
        location: form.location,
        amount: ritual.price,
        user_id: user?.id || 1,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim()
      };

      console.log("Sending booking data:", bookingData);

      const res = await API.post("/create-booking.php", bookingData);

      console.log("Booking response:", res.data);

      if (res.data && res.data.success === true && res.data.booking_id) {
        // Store booking info for payment page
        sessionStorage.setItem('booking_info', JSON.stringify({
          booking_id: res.data.booking_id,
          booking_ref: res.data.booking_ref,
          amount: res.data.amount,
          ritual_name: ritual.name
        }));
        
        navigate("/payment/" + res.data.booking_id);
      } else {
        alert("Booking failed: " + (res.data?.message || "Database error"));
      }
    } catch (error) {
      console.error("Booking error:", error);
      if (error.response?.status === 401) {
        alert("Your session has expired. Please login again.");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } else if (error.response?.data?.message) {
        alert("Booking failed: " + error.response.data.message);
      } else {
        alert("Booking failed. Please try again.");
      }
    }
  };

  if (authLoading || loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5 text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">
            {authLoading ? "Checking authentication..." : "Loading ritual details from database..."}
          </p>
          {error && <p className="text-danger">{error}</p>}
        </div>
        <Footer />
      </>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5">
          <div className="alert alert-warning text-center">
            <div className="display-1 mb-3">🔒</div>
            <h5>Authentication Required</h5>
            <p>Please login to book rituals.</p>
            <button 
              onClick={() => {
                sessionStorage.setItem("redirectAfterLogin", `/booking/${id}`);
                navigate("/login");
              }} 
              className="btn btn-warning mt-3"
            >
              Go to Login
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!ritual) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5">
          <div className="alert alert-danger text-center">
            <h5>Ritual Not Found</h5>
            <p>The ritual you're trying to book doesn't exist in the database.</p>
            <p className="text-muted">ID: {id}</p>
            <button 
              onClick={() => navigate("/rituals")} 
              className="btn btn-warning mt-3"
            >
              Browse Available Rituals
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="container mt-5 pt-5">
        <div className="text-center mb-5">
          <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="bg-warning rounded-circle p-3 me-3">
              <span className="fs-2">📅</span>
            </div>
            <div>
              <h1 className="display-6 fw-bold mb-1">Book {ritual.name}</h1>
              <p className="text-muted mb-0">Schedule your ritual in simple steps</p>
            </div>
          </div>
          
          <div className="alert alert-info d-inline-flex align-items-center">
            <i className="bi bi-person-check me-2"></i>
            <div>
              <strong>Logged in as:</strong> {user?.name || user?.email}
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow-sm border-warning mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="fw-bold text-warning mb-2">
                      <i className="bi bi-candle me-2"></i>
                      {ritual.name}
                    </h5>
                    <p className="mb-2 text-muted">{ritual.description}</p>
                    <div>
                      <span className="badge bg-warning text-dark me-2">
                        <i className="bi bi-clock me-1"></i>
                        {ritual.duration || "2-3 hours"}
                      </span>
                      <span className="badge bg-light text-dark">
                        <i className="bi bi-people me-1"></i>
                        Up to {ritual.max_people || "10"} people
                      </span>
                    </div>
                  </div>
                  <div className="text-end">
                    <h4 className="text-success fw-bold mb-0">₹ {ritual.price}</h4>
                    <small className="text-muted">All inclusive</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-person me-2"></i>
                  Contact Information
                </h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Enter 10-digit phone number"
                      maxLength="10"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-calendar-date me-2"></i>
                  Select Date
                </h5>
                <input
                  type="date"
                  className="form-control form-control-lg"
                  min={getTomorrow()}
                  max={getMaxDate()}
                  value={form.booking_date}
                  onChange={(e) => setForm({ ...form, booking_date: e.target.value })}
                />
                <small className="text-muted mt-2 d-block">
                  <i className="bi bi-info-circle me-1"></i>
                  Select a date between tomorrow and 3 months from now
                </small>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-clock me-2"></i>
                  Select Time Slot
                </h5>
                <div className="row g-3">
                  {timeSlots.map((slot, index) => (
                    <div className="col-md-6" key={index}>
                      <div
                        className={`p-3 rounded border text-center cursor-pointer transition-all ${
                          form.time_slot === slot.time ? "bg-warning border-warning text-white" : "border-light"
                        }`}
                        onClick={() => setForm({ ...form, time_slot: slot.time })}
                      >
                        <div className="display-6 mb-2">{slot.icon}</div>
                        <h6 className="mb-1">{slot.label}</h6>
                        <small className="text-muted">
                          {slot.time === "custom" ? "Your preferred time" : slot.time}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>

                {form.time_slot === "custom" && (
                  <div className="mt-4">
                    <label className="form-label fw-bold">
                      <i className="bi bi-clock-history me-2"></i>
                      Enter your preferred time
                    </label>
                    <input
                      type="time"
                      className="form-control form-control-lg"
                      value={form.custom_time}
                      onChange={(e) => setForm({ ...form, custom_time: e.target.value })}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-geo-alt me-2"></i>
                  Location Details
                </h5>
                <textarea
                  className="form-control form-control-lg"
                  rows="4"
                  placeholder="Enter complete address with house number, street, area, city, and pincode"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
                <small className="text-muted mt-2 d-block">
                  <i className="bi bi-info-circle me-1"></i>
                  Example: 12A, Lakshmi Nagar, Anna Salai, Chennai - 600002
                </small>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-lg sticky-top" style={{ top: "20px" }}>
              <div className="card-body">
                <h5 className="fw-bold mb-4 border-bottom pb-3">
                  <i className="bi bi-receipt me-2"></i>
                  Booking Summary
                </h5>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Ritual:</span>
                    <span className="fw-bold">{ritual.name}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Name:</span>
                    <span className={form.name ? "fw-bold" : "text-danger"}>
                      {form.name || "Required"}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Contact:</span>
                    <span className={form.email ? "fw-bold" : "text-danger"}>
                      {form.email || "Required"}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Date:</span>
                    <span className={form.booking_date ? "fw-bold" : "text-danger"}>
                      {form.booking_date || "Not selected"}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Time:</span>
                    <span className={form.time_slot ? "fw-bold" : "text-danger"}>
                      {form.time_slot === "custom" 
                        ? (form.custom_time || "Custom time") 
                        : (form.time_slot || "Not selected")}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Location:</span>
                    <span className={form.location ? "fw-bold" : "text-danger"}>
                      {form.location 
                        ? "✓ Added"
                        : "Required"}
                    </span>
                  </div>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h6 className="mb-0">Total Amount</h6>
                    <small className="text-muted">Inclusive of all charges</small>
                  </div>
                  <h3 className="text-success fw-bold mb-0">₹ {ritual.price}</h3>
                </div>

                <button
                  className="btn btn-warning w-100 py-3 fw-bold"
                  disabled={!form.booking_date || !form.time_slot || !form.location.trim() || 
                           !form.name.trim() || !form.email.trim() || !form.phone.trim()}
                  onClick={submitBooking}
                >
                  <i className="bi bi-credit-card me-2"></i>
                  Continue to Payment
                </button>

                <small className="text-muted text-center mt-3 d-block">
                  <i className="bi bi-shield-check me-1"></i>
                  Secure payment gateway
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx="true">{`
        .cursor-pointer {
          cursor: pointer;
          transition: all 0.3s;
        }
        .cursor-pointer:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .btn-warning {
          background: linear-gradient(135deg, #ffc107, #ff9800);
          border: none;
          color: white;
          transition: all 0.3s;
        }
        .btn-warning:hover:not(:disabled) {
          background: linear-gradient(135deg, #ff9800, #f57c00);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
        }
        .btn-warning:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none !important;
        }
        .sticky-top {
          position: sticky;
          top: 100px;
        }
      `}</style>
    </>
  );
}