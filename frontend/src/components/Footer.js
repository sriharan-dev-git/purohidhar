import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "All Rituals", path: "/rituals" },
    { name: "Homa & Yajna", path: "/rituals/homa" },
    { name: "Puja Services", path: "/rituals/puja" },
    { name: "Booking Status", path: "/bookings" },
    { name: "About Us", path: "/about" },
  ];

  const services = [
    "Griha Pravesh Puja",
    "Satyanarayana Puja",
    "Lakshmi Puja",
    "Ganapathi Homam",
    "Wedding Rituals",
    "Baby Naming",
    "Vastu Shanti",
    "Monthly Pujas"
  ];

  const contactInfo = [
    { icon: <FaPhone />, text: "+91 98765 43210", link: "tel:+919876543210" },
    { icon: <FaEnvelope />, text: "contact@purohidhar.com", link: "mailto:contact@purohidhar.com" },
    { icon: <FaMapMarkerAlt />, text: "No. 123, Temple Street, Mylapore, Chennai - 600004", link: "https://maps.google.com" },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, name: "Facebook", link: "https://facebook.com/purohidhar" },
    { icon: <FaInstagram />, name: "Instagram", link: "https://instagram.com/purohidhar" },
    { icon: <FaWhatsapp />, name: "WhatsApp", link: "https://wa.me/919876543210" },
  ];

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-dark text-light pt-5 mt-5">
        <div className="container">
          <div className="row">
            {/* Company Info */}
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-warning rounded-circle p-2 me-3">
                  <span className="fs-4">🕉️</span>
                </div>
                <div>
                  <h3 className="h4 fw-bold mb-0">PUROHIDHAR</h3>
                  <small className="text-warning">Sacred Rituals • Divine Traditions</small>
                </div>
              </div>
              <p className="text-muted mb-4">
                Serving devotees since 2010 with authentic Vedic rituals, experienced priests, 
                and complete puja materials. Your spiritual journey is our priority.
              </p>
              
              {/* Social Links */}
              <div className="d-flex gap-3 mb-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-warning btn-sm rounded-circle"
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h5 className="text-warning mb-4">Quick Links</h5>
              <ul className="list-unstyled">
                {quickLinks.map((link, index) => (
                  <li key={index} className="mb-2">
                    <Link 
                      to={link.path} 
                      className="text-light text-decoration-none hover-gold"
                    >
                      → {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h5 className="text-warning mb-4">Our Services</h5>
              <ul className="list-unstyled">
                {services.map((service, index) => (
                  <li key={index} className="mb-2">
                    <span className="text-muted">✓</span>
                    <span className="ms-2">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h5 className="text-warning mb-4">Contact Us</h5>
              <ul className="list-unstyled">
                {contactInfo.map((info, index) => (
                  <li key={index} className="mb-3 d-flex align-items-start">
                    <span className="text-warning me-2 mt-1">{info.icon}</span>
                    <a 
                      href={info.link} 
                      className="text-light text-decoration-none hover-gold"
                      target={info.link.startsWith('http') ? "_blank" : "_self"}
                      rel={info.link.startsWith('http') ? "noopener noreferrer" : ""}
                    >
                      {info.text}
                    </a>
                  </li>
                ))}
              </ul>
              
              {/* Timing */}
              <div className="mt-4">
                <h6 className="text-warning">Service Hours</h6>
                <p className="text-muted mb-0">Monday - Sunday: 6:00 AM - 9:00 PM</p>
                <p className="text-muted">Emergency: 24/7 Available</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-secondary my-4" />

          {/* Bottom Bar */}
          <div className="row align-items-center">
            <div className="col-md-6 mb-3 mb-md-0">
              <p className="mb-0 text-muted">
                © {currentYear} <span className="text-warning">Purohidhar</span>. 
                All Rights Reserved.
              </p>
              <small className="text-muted">
                VAT No: TN123456789 • License No: CHN/2023/PUJA/456
              </small>
            </div>
            
            <div className="col-md-6 text-md-end">
              <div className="d-flex flex-wrap gap-3 justify-content-md-end">
                <Link to="/privacy" className="text-muted text-decoration-none small hover-gold">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-muted text-decoration-none small hover-gold">
                  Terms & Conditions
                </Link>
                <Link to="/refund" className="text-muted text-decoration-none small hover-gold">
                  Refund Policy
                </Link>
                <Link to="/sitemap" className="text-muted text-decoration-none small hover-gold">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="row mt-4">
            <div className="col-12">
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <div className="badge bg-warning text-dark p-2">
                  🔐 100% Secure Payments
                </div>
                <div className="badge bg-warning text-dark p-2">
                  🏆 Certified Priests
                </div>
                <div className="badge bg-warning text-dark p-2">
                  ⭐ 4.9/5 Customer Rating
                </div>
                <div className="badge bg-warning text-dark p-2">
                  🚚 Free Puja Materials
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Float Button */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp className="fs-4" />
        </a>
      </footer>

      <style jsx="true">{`
        footer {
          position: relative;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        }
        .hover-gold {
          transition: all 0.3s ease;
        }
        .hover-gold:hover {
          color: #ffc107 !important;
          transform: translateX(5px);
        }
        .whatsapp-float {
          position: fixed;
          width: 60px;
          height: 60px;
          bottom: 30px;
          right: 30px;
          background-color: #25d366;
          color: white;
          border-radius: 50px;
          text-align: center;
          font-size: 30px;
          box-shadow: 0 10px 25px rgba(37, 211, 102, 0.3);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s;
        }
        .whatsapp-float:hover {
          background-color: #128C7E;
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 15px 35px rgba(37, 211, 102, 0.4);
        }
        .badge {
          border-radius: 20px;
          font-weight: 500;
          transition: transform 0.3s;
        }
        .badge:hover {
          transform: translateY(-3px);
        }
        @media (max-width: 768px) {
          .whatsapp-float {
            width: 50px;
            height: 50px;
            bottom: 20px;
            right: 20px;
          }
        }
      `}</style>
    </>
  );
}