import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../api/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      const redirectUrl = sessionStorage.getItem("redirectAfterLogin") || "/account";
      if (redirectUrl) {
        sessionStorage.removeItem("redirectAfterLogin");
        navigate(redirectUrl);
      } else {
        navigate("/account");
      }
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    // Basic validation
    if (!formData.email.trim()) {
      setError("Email is required");
      setLoading(false);
      return;
    }
    
    if (!formData.password.trim()) {
      setError("Password is required");
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      console.log("Login attempt with email:", formData.email);
      
      const res = await API.post("/login.php", formData);
      console.log("Login response:", res.data);
      
      if (res.data.success) {
        setSuccessMessage("Login successful! Redirecting...");
        
        // Store token and user data
        login(res.data.token, res.data.user);
        
        // Wait a moment to show success message
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const redirectUrl = sessionStorage.getItem("redirectAfterLogin");
        if (redirectUrl) {
          sessionStorage.removeItem("redirectAfterLogin");
          navigate(redirectUrl);
        } else {
          navigate("/account");
        }
      } else {
        setError(res.data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error("Login error:", err);
      
      // Handle different error types
      if (!err.response) {
        setError("Network error. Please check your internet connection and try again.");
      } else if (err.response.status === 401) {
        setError("Invalid email or password");
      } else if (err.response.status === 500) {
        setError("Server error. Please try again later.");
      } else {
        setError(err.response.data?.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    
    // Clear error when user starts typing
    if (error) setError("");
  };

  return (
    <>
      <Navbar />
      
      <div className="container mt-5 pt-4">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg rounded-3">
              <div className="card-body p-4 p-md-5">
                {/* Header */}
                <div className="text-center mb-4">
                  <div className="bg-warning rounded-circle p-3 d-inline-block mb-3">
                    <i className="bi bi-person-check fs-2 text-dark"></i>
                  </div>
                  <h3 className="fw-bold mb-2">Login to Your Account</h3>
                  <p className="text-muted">Access your bookings and account details</p>
                </div>

                {/* Success Message */}
                {successMessage && (
                  <div className="alert alert-success alert-dismissible fade show">
                    <i className="bi bi-check-circle me-2"></i>
                    {successMessage}
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setError("")}
                    ></button>
                  </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Email Address</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-3 text-end">
                    <Link to="/forgot-password" className="text-decoration-none">
                      <small>Forgot password?</small>
                    </Link>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning w-100 py-3 fw-bold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Logging in...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Login
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="text-center my-4">
                  <span className="text-muted">OR</span>
                </div>

                {/* Register Link */}
                <div className="text-center mt-3">
                  <p className="text-muted mb-0">
                    Don't have an account?{" "}
                    <Link 
                      to="/register" 
                      className="text-warning fw-bold text-decoration-none"
                    >
                      Sign up now
                    </Link>
                  </p>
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