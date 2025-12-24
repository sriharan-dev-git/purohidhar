import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      
      <div className="container mt-5 pt-4">
        {/* Hero Section */}
        <div className="row align-items-center mb-5">
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold mb-4">About Purohidhar</h1>
            <p className="lead text-muted mb-4">
              Your trusted partner in performing authentic Vedic rituals with devotion, 
              precision, and spiritual significance since 2010.
            </p>
            <div className="d-flex gap-3">
              <span className="badge bg-warning p-2">🕉️ Vedic Authenticity</span>
              <span className="badge bg-warning p-2">🏆 Certified Priests</span>
              <span className="badge bg-warning p-2">🌟 5000+ Rituals</span>
            </div>
          </div>
          <div className="col-lg-6 text-center">
            <div className="bg-warning rounded-circle p-5 d-inline-block">
              <span className="display-1">🕉️</span>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="row mb-5">
          <div className="col-md-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="display-4 mb-3">🎯</div>
                <h4 className="fw-bold mb-3">Our Mission</h4>
                <p className="text-muted">
                  To make authentic Vedic rituals accessible to everyone while maintaining 
                  traditional purity, precision, and spiritual significance. We bridge the 
                  gap between ancient traditions and modern convenience.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="display-4 mb-3">👁️</div>
                <h4 className="fw-bold mb-3">Our Vision</h4>
                <p className="text-muted">
                  To become the most trusted platform for Hindu rituals worldwide, 
                  preserving our cultural heritage while adapting to contemporary needs 
                  through technology and dedicated service.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Priests */}
        <div className="mb-5">
          <h2 className="text-center mb-4 fw-bold">Our Certified Priests</h2>
          <div className="row">
            {[
              { name: "Shri. Ramesh Iyer", exp: "25+ years", specialization: "Yajna & Homa", icon: "👨‍🦳" },
              { name: "Shri. Krishna Sharma", exp: "18+ years", specialization: "Marriage Rituals", icon: "👨‍🦱" },
              { name: "Shri. Venkatesh Bhatt", exp: "20+ years", specialization: "Puja & Archana", icon: "👨‍🦲" },
              { name: "Shri. Sundar Raj", exp: "15+ years", specialization: "House Warming", icon: "👨‍💼" },
            ].map((priest, index) => (
              <div className="col-md-3 col-6 mb-4" key={index}>
                <div className="card border-0 text-center shadow-sm h-100">
                  <div className="card-body p-3">
                    <div className="bg-warning rounded-circle p-3 mx-auto mb-3" style={{width: '80px', height: '80px'}}>
                      <span className="fs-2">{priest.icon}</span>
                    </div>
                    <h6 className="fw-bold mb-1">{priest.name}</h6>
                    <small className="text-muted d-block">{priest.exp} Experience</small>
                    <small className="text-warning">{priest.specialization}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-5">
          <h2 className="text-center mb-4 fw-bold">Why Choose Purohidhar?</h2>
          <div className="row">
            {[
              { icon: "🎓", title: "Vedic Scholars", desc: "All priests are Veda-trained and certified" },
              { icon: "📦", title: "Complete Materials", desc: "We provide all puja materials included" },
              { icon: "⏰", title: "Punctuality", desc: "Always on time as per muhurtham" },
              { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges, clear pricing" },
              { icon: "📱", title: "Easy Booking", desc: "Book rituals online in minutes" },
              { icon: "👨‍👩‍👧‍👦", title: "Family Tradition", desc: "Preserving traditions for generations" },
            ].map((item, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <div className="d-flex align-items-start p-3">
                  <div className="bg-warning rounded-circle p-2 me-3">
                    <span className="fs-4">{item.icon}</span>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{item.title}</h6>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="card bg-warning border-0 mb-5">
          <div className="card-body p-4">
            <div className="row text-center">
              <div className="col-md-3 col-6 mb-3">
                <h2 className="fw-bold display-6">5000+</h2>
                <p className="mb-0">Rituals Performed</p>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <h2 className="fw-bold display-6">12+</h2>
                <p className="mb-0">Years Experience</p>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <h2 className="fw-bold display-6">50+</h2>
                <p className="mb-0">Certified Priests</p>
              </div>
              <div className="col-md-3 col-6 mb-3">
                <h2 className="fw-bold display-6">25+</h2>
                <p className="mb-0">Cities Served</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}