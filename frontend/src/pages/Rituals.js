// pages/Rituals.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API } from '../api/api';

const Rituals = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [rituals, setRituals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRituals();
  }, []);

  const fetchRituals = async () => {
    try {
      setLoading(true);
      // Fetch rituals without authentication header
      const response = await API.get('/get-rituals.php');
      console.log('Rituals API Response:', response.data);
      
      if (response.data && response.data.success) {
        // Make sure we always set an array
        setRituals(response.data.rituals || []);
      } else {
        console.log('No rituals found:', response.data.message);
        setRituals([]);
      }
    } catch (error) {
      console.error('Error fetching rituals:', error);
      // Fallback to mock data if API fails
      setRituals(getMockRituals());
    } finally {
      setLoading(false);
    }
  };

  // Fallback mock data in case API fails
  const getMockRituals = () => {
    return [
      {
        id: 1,
        name: "Griha Pravesh Puja",
        description: "House warming ceremony for new home",
        price: 6000,
        duration: "2-3 hours",
        status: "active"
      },
      {
        id: 2,
        name: "Satyanarayana Puja",
        description: "Lord Vishnu worship for peace and prosperity",
        price: 4500,
        duration: "2 hours",
        status: "active"
      },
      {
        id: 3,
        name: "Lakshmi Puja",
        description: "Goddess Lakshmi worship for wealth",
        price: 5500,
        duration: "2.5 hours",
        status: "active"
      },
      {
        id: 4,
        name: "Ganesh Chaturthi Puja",
        description: "Lord Ganesha worship for success",
        price: 5000,
        duration: "3 hours",
        status: "active"
      },
      {
        id: 5,
        name: "Navagraha Puja",
        description: "Worship of nine planets for harmony",
        price: 7000,
        duration: "4 hours",
        status: "active"
      },
      {
        id: 6,
        name: "Maha Mrityunjaya Jaap",
        description: "Lord Shiva worship for health and longevity",
        price: 8000,
        duration: "3.5 hours",
        status: "active"
      }
    ];
  };

  const handleBookClick = (ritualId) => {
    if (!isAuthenticated) {
      sessionStorage.setItem("redirectAfterLogin", `/booking/${ritualId}`);
      navigate("/login");
    } else {
      navigate(`/booking/${ritualId}`);
    }
  };

  const filteredRituals = rituals.filter(ritual => 
    ritual.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ritual.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5">
          <div className="d-flex justify-content-center align-items-center min-vh-50 py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-3">Loading rituals...</span>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="container mt-5 pt-5">
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-3" style={{ color: '#8B4513' }}>
            <i className="bi bi-candle me-2"></i>
            Available Rituals
          </h1>
          <p className="text-muted mb-4">
            Book sacred rituals performed by experienced Purohidhars
          </p>
          
          {/* Search Bar */}
          <div className="row justify-content-center mb-4">
            <div className="col-md-8 col-lg-6">
              <div className="input-group input-group-lg shadow-sm">
                <span className="input-group-text bg-white border-warning">
                  <i className="bi bi-search text-warning"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-warning"
                  placeholder="Search rituals by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ borderLeft: 'none' }}
                />
                {searchTerm && (
                  <button 
                    className="btn btn-outline-secondary border-warning"
                    onClick={() => setSearchTerm('')}
                    style={{ borderLeft: 'none' }}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Login Prompt for Guests */}
          {!isAuthenticated && (
            <div className="alert alert-warning alert-dismissible fade show d-flex align-items-center mb-4" role="alert">
              <div className="d-flex align-items-center">
                <i className="bi bi-info-circle fs-5 me-3"></i>
                <div>
                  <strong>Login Required</strong> - Please login to book rituals
                </div>
              </div>
              <Link to="/login" className="btn btn-warning btn-sm ms-3">
                <i className="bi bi-box-arrow-in-right me-1"></i> Login Now
              </Link>
              <button type="button" className="btn-close ms-3" data-bs-dismiss="alert"></button>
            </div>
          )}

          {/* Show user is logged in */}
          {isAuthenticated && (
            <div className="alert alert-success d-flex align-items-center mb-4">
              <i className="bi bi-check-circle-fill me-3 fs-5"></i>
              <div>
                <strong>Logged In</strong> - You can book rituals now!
              </div>
            </div>
          )}
        </div>

        {/* Rituals Count */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                Showing <span className="text-warning fw-bold">{filteredRituals.length}</span> rituals
                {searchTerm && <span> for "<i>{searchTerm}</i>"</span>}
              </h5>
              <button 
                className="btn btn-outline-warning btn-sm"
                onClick={fetchRituals}
                disabled={loading}
              >
                <i className="bi bi-arrow-clockwise me-1"></i>
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Rituals Grid */}
        <div className="row">
          {filteredRituals.length === 0 ? (
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5">
                  <div className="display-1 text-muted mb-3">
                    <i className="bi bi-candle"></i>
                  </div>
                  <h4 className="text-muted mb-3">
                    {searchTerm ? 'No matching rituals found' : 'No rituals available at the moment'}
                  </h4>
                  <p className="text-muted mb-4">
                    Please check back later or contact us for special rituals.
                  </p>
                  {searchTerm ? (
                    <button 
                      className="btn btn-warning"
                      onClick={() => setSearchTerm('')}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Clear Search
                    </button>
                  ) : (
                    <button 
                      className="btn btn-warning"
                      onClick={fetchRituals}
                    >
                      <i className="bi bi-arrow-clockwise me-1"></i> Try Again
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            filteredRituals.map((ritual) => (
              <div key={ritual.id} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100 shadow-sm border-0 hover-lift">
                  <div className="card-body p-4 d-flex flex-column">
                    {/* Ritual Icon */}
                    <div className="text-center mb-3">
                      <div className="bg-warning rounded-circle p-3 d-inline-block">
                        <i className="bi bi-candle-fill fs-3 text-white"></i>
                      </div>
                    </div>
                    
                    {/* Ritual Info */}
                    <h5 className="card-title fw-bold text-center mb-3" style={{ color: '#8B4513' }}>
                      {ritual.name}
                    </h5>
                    
                    <p className="card-text text-muted text-center mb-4 flex-grow-1">
                      {ritual.description}
                    </p>
                    
                    {/* Details */}
                    <div className="d-flex justify-content-between mb-3">
                      <div className="text-center flex-fill">
                        <div className="text-muted small mb-1">
                          <i className="bi bi-clock"></i> Duration
                        </div>
                        <div className="fw-bold">
                          {ritual.duration}
                        </div>
                      </div>
                      <div className="text-center flex-fill">
                        <div className="text-muted small mb-1">
                          <i className="bi bi-currency-rupee"></i> Price
                        </div>
                        <div className="fw-bold text-success">
                          ₹ {ritual.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    {/* Book Button */}
                    <div className="mt-auto">
                      {isAuthenticated ? (
                        <Link 
                          to={`/booking/${ritual.id}`}
                          className="btn btn-warning w-100 py-2"
                        >
                          <i className="bi bi-calendar-plus me-2"></i>
                          Book Now
                        </Link>
                      ) : (
                        <button 
                          className="btn btn-outline-warning w-100 py-2"
                          onClick={() => handleBookClick(ritual.id)}
                        >
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          Login to Book
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Additional Info */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card bg-light border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h5 className="fw-bold mb-2" style={{ color: '#8B4513' }}>
                      <i className="bi bi-question-circle me-2"></i>
                      Need Help Choosing a Ritual?
                    </h5>
                    <p className="text-muted mb-0">
                      Our experienced Purohidhars can guide you in selecting the right ritual 
                      for your spiritual needs. Contact us for personalized recommendations.
                    </p>
                  </div>
                  <div className="col-md-4 text-md-end mt-3 mt-md-0">
                    <Link to="/contact" className="btn btn-warning px-4">
                      <i className="bi bi-chat-dots me-1"></i>
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style jsx="true">{`
        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(255, 193, 7, 0.1);
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(139, 69, 19, 0.15) !important;
          border-color: rgba(255, 193, 7, 0.3);
        }
        .border-warning {
          border-color: #ffc107 !important;
        }
        .btn-outline-warning:hover {
          background-color: #ffc107;
          color: #000;
        }
        .card-title {
          min-height: 3rem;
        }
      `}</style>
    </>
  );
};

export default Rituals;