// pages/Purohidhars.js
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API } from '../api/api';

export default function Purohidhars() {
  const [purohidhars, setPurohidhars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [minExperience, setMinExperience] = useState(0);
  const [locationFilter, setLocationFilter] = useState('');
  const [specialties, setSpecialties] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedPurohidhar, setSelectedPurohidhar] = useState(null);

  useEffect(() => {
    fetchPurohidhars();
    fetchSpecialties();
  }, []);

  const fetchPurohidhars = async () => {
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filterSpecialty !== 'all') params.append('specialty', filterSpecialty);
      if (minExperience > 0) params.append('min_experience', minExperience);
      if (locationFilter) params.append('location', locationFilter);

      const res = await API.get(`/get-purohidhars.php?${params.toString()}`);
      
      if (res.data.success) {
        setPurohidhars(res.data.purohidhars || []);
        
        // Extract unique locations
        const uniqueLocations = [...new Set(res.data.purohidhars.map(p => p.location))];
        setLocations(uniqueLocations);
      } else {
        console.error("Failed to fetch purohidhars:", res.data.message);
        alert("Failed to load purohidhars. Please try again.");
      }
    } catch (error) {
      console.error("Error fetching purohidhars:", error);
      alert("Failed to connect to server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecialties = async () => {
    try {
      const res = await API.get("/get-purohidhars.php");
      if (res.data.success) {
        setSpecialties(res.data.specialties || []);
      }
    } catch (error) {
      console.error("Error fetching specialties:", error);
    }
  };

  const fetchPurohidharDetails = async (id) => {
    try {
      const res = await API.get(`/get-purohidhar.php?id=${id}`);
      if (res.data.success) {
        setSelectedPurohidhar(res.data.purohidhar);
      }
    } catch (error) {
      console.error("Error fetching purohidhar details:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchPurohidhars();
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setFilterSpecialty('all');
    setMinExperience(0);
    setLocationFilter('');
    setLoading(true);
    fetchPurohidhars();
  };

  const handleBookPurohidhar = (purohidharId) => {
    // Redirect to booking page or open booking modal
    window.location.href = `/book-purohidhar/${purohidharId}`;
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container text-center py-5" style={{ minHeight: '60vh' }}>
          <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading Purohidhars...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="container py-5">
        {/* Hero Section */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h1 className="display-4 fw-bold mb-3">👳 Our Purohidhars</h1>
            <p className="lead text-muted">
              Experienced and certified priests for all your religious ceremonies
            </p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <form onSubmit={handleSearch}>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Search by Name or Specialty</label>
                  <div className="input-group">
                    <span className="input-group-text bg-warning border-warning">
                      🔍
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search purohidhars..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="col-md-3 mb-3">
                  <label className="form-label">Specialty</label>
                  <select 
                    className="form-select"
                    value={filterSpecialty}
                    onChange={(e) => setFilterSpecialty(e.target.value)}
                  >
                    <option value="all">All Specialties</option>
                    {specialties.map((specialty, index) => (
                      <option key={index} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                </div>
                
                <div className="col-md-2 mb-3">
                  <label className="form-label">Min Experience</label>
                  <select 
                    className="form-select"
                    value={minExperience}
                    onChange={(e) => setMinExperience(parseInt(e.target.value))}
                  >
                    <option value="0">Any</option>
                    <option value="5">5+ years</option>
                    <option value="10">10+ years</option>
                    <option value="15">15+ years</option>
                    <option value="20">20+ years</option>
                  </select>
                </div>
                
                <div className="col-md-2 mb-3">
                  <label className="form-label">Location</label>
                  <select 
                    className="form-select"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  >
                    <option value="">All Locations</option>
                    {locations.map((location, index) => (
                      <option key={index} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                
                <div className="col-md-1 mb-3 d-flex align-items-end">
                  <button type="submit" className="btn btn-warning w-100">
                    Search
                  </button>
                </div>
              </div>
              
              <div className="row">
                <div className="col-12">
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handleResetFilters}
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="row mb-4">
          <div className="col-md-3 col-6 mb-3">
            <div className="card border-0 bg-light">
              <div className="card-body text-center">
                <h3 className="fw-bold">{purohidhars.length}</h3>
                <p className="text-muted mb-0">Available Purohidhars</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="card border-0 bg-light">
              <div className="card-body text-center">
                <h3 className="fw-bold">
                  {purohidhars.length > 0 
                    ? Math.round(purohidhars.reduce((acc, p) => acc + (p.experience_years || 0), 0) / purohidhars.length)
                    : 0}
                </h3>
                <p className="text-muted mb-0">Avg. Experience (Years)</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="card border-0 bg-light">
              <div className="card-body text-center">
                <h3 className="fw-bold">
                  {[...new Set(purohidhars.flatMap(p => p.languages))].length}
                </h3>
                <p className="text-muted mb-0">Languages</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-6 mb-3">
            <div className="card border-0 bg-light">
              <div className="card-body text-center">
                <h3 className="fw-bold">{specialties.length}</h3>
                <p className="text-muted mb-0">Specialties</p>
              </div>
            </div>
          </div>
        </div>

        {/* Purohidhars Grid */}
        {purohidhars.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-4 mb-3">👳</div>
            <h3>No Purohidhars Found</h3>
            <p className="text-muted mb-4">Try adjusting your search criteria</p>
            <button 
              className="btn btn-warning"
              onClick={handleResetFilters}
            >
              View All Purohidhars
            </button>
          </div>
        ) : (
          <div className="row">
            {purohidhars.map((purohidhar) => (
              <div className="col-md-6 col-lg-4 mb-4" key={purohidhar.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <div className="text-center mb-3">
                      <div className="profile-avatar mb-2">
                        <div className="avatar-circle">
                          {purohidhar.name.charAt(0)}
                        </div>
                      </div>
                      <h4 className="card-title mb-1">{purohidhar.name}</h4>
                      <div className="text-warning mb-2">
                        {'★'.repeat(Math.floor(purohidhar.rating))}
                        {'☆'.repeat(5 - Math.floor(purohidhar.rating))}
                        <span className="ms-1">({purohidhar.rating})</span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">🎓</span>
                        <div>
                          <strong>Specialty:</strong>
                          <div className="text-muted">{purohidhar.specialty}</div>
                        </div>
                      </div>
                      
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">📅</span>
                        <div>
                          <strong>Experience:</strong>
                          <div className="text-muted">{purohidhar.experience}</div>
                        </div>
                      </div>
                      
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">🗣️</span>
                        <div>
                          <strong>Languages:</strong>
                          <div className="text-muted">
                            {Array.isArray(purohidhar.languages) 
                              ? purohidhar.languages.join(', ') 
                              : purohidhar.languages}
                          </div>
                        </div>
                      </div>
                      
                      <div className="d-flex align-items-center mb-2">
                        <span className="me-2">📍</span>
                        <div>
                          <strong>Location:</strong>
                          <div className="text-muted">{purohidhar.location}</div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="card-text text-muted small">
                      {purohidhar.description?.substring(0, 100)}...
                    </p>
                    
                    <div className="mt-3 text-center">
                      <button 
                        className="btn btn-warning me-2"
                        onClick={() => fetchPurohidharDetails(purohidhar.id)}
                      >
                        View Details
                      </button>
                      <button 
                        className="btn btn-outline-warning"
                        onClick={() => handleBookPurohidhar(purohidhar.id)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* How to Book Section */}
        <div className="row mt-5 pt-5 border-top">
          <div className="col-12 text-center mb-4">
            <h2 className="fw-bold">How to Book a Purohidhar</h2>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card border-0 text-center h-100">
              <div className="card-body">
                <div className="display-4 mb-3">1️⃣</div>
                <h5>Browse & Select</h5>
                <p className="text-muted">View profiles and select a suitable purohidhar</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card border-0 text-center h-100">
              <div className="card-body">
                <div className="display-4 mb-3">2️⃣</div>
                <h5>Check Availability</h5>
                <p className="text-muted">Check availability for your preferred date</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card border-0 text-center h-100">
              <div className="card-body">
                <div className="display-4 mb-3">3️⃣</div>
                <h5>Provide Details</h5>
                <p className="text-muted">Provide ritual details and address</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-3">
            <div className="card border-0 text-center h-100">
              <div className="card-body">
                <div className="display-4 mb-3">4️⃣</div>
                <h5>Confirm Booking</h5>
                <p className="text-muted">Make payment to confirm the booking</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Purohidhar Details */}
      {selectedPurohidhar && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedPurohidhar.name}</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setSelectedPurohidhar(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-4 text-center">
                    <div className="avatar-circle-lg mb-3">
                      {selectedPurohidhar.name.charAt(0)}
                    </div>
                    <div className="text-warning mb-2">
                      {'★'.repeat(Math.floor(selectedPurohidhar.rating))}
                      {'☆'.repeat(5 - Math.floor(selectedPurohidhar.rating))}
                      <span className="ms-1">({selectedPurohidhar.rating} Rating)</span>
                    </div>
                    <button 
                      className="btn btn-warning w-100"
                      onClick={() => handleBookPurohidhar(selectedPurohidhar.id)}
                    >
                      Book This Purohidhar
                    </button>
                  </div>
                  
                  <div className="col-md-8">
                    <div className="mb-3">
                      <h6>🎓 Specialty</h6>
                      <p>{selectedPurohidhar.specialty}</p>
                    </div>
                    
                    <div className="mb-3">
                      <h6>📅 Experience</h6>
                      <p>{selectedPurohidhar.experience} ({selectedPurohidhar.experience_years} years)</p>
                    </div>
                    
                    <div className="mb-3">
                      <h6>🗣️ Languages</h6>
                      <p>{Array.isArray(selectedPurohidhar.languages) 
                        ? selectedPurohidhar.languages.join(', ') 
                        : selectedPurohidhar.languages}</p>
                    </div>
                    
                    <div className="mb-3">
                      <h6>📍 Location</h6>
                      <p>{selectedPurohidhar.location}</p>
                    </div>
                    
                    <div className="mb-3">
                      <h6>📞 Contact</h6>
                      <p>Phone: {selectedPurohidhar.phone}</p>
                      {selectedPurohidhar.email && (
                        <p>Email: {selectedPurohidhar.email}</p>
                      )}
                    </div>
                    
                    <div className="mb-3">
                      <h6>📋 Description</h6>
                      <p>{selectedPurohidhar.description}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setSelectedPurohidhar(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />

      <style jsx="true">{`
        .card {
          transition: transform 0.3s, box-shadow 0.3s;
          border-radius: 15px;
        }
        
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .avatar-circle {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #ffc107, #ff9800);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: bold;
          color: white;
          margin: 0 auto;
        }
        
        .avatar-circle-lg {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #ffc107, #ff9800);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          font-weight: bold;
          color: white;
          margin: 0 auto;
        }
        
        .profile-avatar {
          margin-top: -50px;
        }
        
        .modal-content {
          border-radius: 15px;
        }
      `}</style>
    </>
  );
}