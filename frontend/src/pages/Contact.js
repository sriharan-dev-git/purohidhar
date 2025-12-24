import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { API } from "../api/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await API.post("/contact.php", formData);
      if (res.data.success) {
        setSuccess(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Contact form error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    { icon: "📞", title: "Call Us", details: ["+91 98765 43210", "+91 98765 43211"], desc: "24/7 Support" },
    { icon: "📧", title: "Email Us", details: ["contact@purohidhar.com", "support@purohidhar.com"], desc: "Response within 2 hours" },
    { icon: "📍", title: "Visit Us", details: ["No. 123, Temple Street", "Mylapore, Chennai - 600004"], desc: "Monday - Saturday: 9AM - 8PM" },
    { icon: "💬", title: "WhatsApp", details: ["+91 98765 43210"], desc: "Instant chat support" },
  ];

  return (
    <>
      <Navbar />
      
      <div className="container mt-5 pt-4">
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-3">Get In Touch</h1>
          <p className="lead text-muted mb-4">
            Have questions about rituals? Need assistance with booking? 
            Our team is here to help you.
          </p>
        </div>

        <div className="row">
          {/* Contact Information */}
          <div className="col-lg-5 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Contact Information</h4>
                
                {contactInfo.map((info, index) => (
                  <div className="d-flex align-items-start mb-4" key={index}>
                    <div className="bg-warning rounded-circle p-2 me-3">
                      <span className="fs-4">{info.icon}</span>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">{info.title}</h6>
                      {info.details.map((detail, i) => (
                        <p key={i} className="mb-1">{detail}</p>
                      ))}
                      <small className="text-muted">{info.desc}</small>
                    </div>
                  </div>
                ))}

                {/* Social Links */}
                <div className="mt-4">
                  <h6 className="fw-bold mb-3">Follow Us</h6>
                  <div className="d-flex gap-3">
                    {[
                      { icon: "📘", label: "Facebook", link: "#" },
                      { icon: "📸", label: "Instagram", link: "#" },
                      { icon: "💬", label: "WhatsApp", link: "#" },
                      { icon: "🐦", label: "Twitter", link: "#" },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.link}
                        className="btn btn-outline-warning rounded-circle"
                        title={social.label}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Send us a Message</h4>
                
                {success && (
                  <div className="alert alert-success alert-dismissible fade show">
                    ✅ Your message has been sent successfully! We'll contact you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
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
                        required
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Phone Number *</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Subject *</label>
                      <select
                        className="form-select"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="Booking Inquiry">Booking Inquiry</option>
                        <option value="Ritual Information">Ritual Information</option>
                        <option value="Payment Issue">Payment Issue</option>
                        <option value="General Question">General Question</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    <div className="col-12 mb-3">
                      <label className="form-label fw-bold">Message *</label>
                      <textarea
                        className="form-control"
                        rows="5"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Please describe your inquiry in detail..."
                      />
                    </div>
                    
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-warning px-5 py-3 fw-bold"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Sending...
                          </>
                        ) : (
                          "📨 Send Message"
                        )}
                      </button>
                    </div>
                  </div>
                </form>

                {/* FAQ Section */}
                <div className="mt-5 pt-4 border-top">
                  <h5 className="fw-bold mb-3">❓ Frequently Asked Questions</h5>
                  <div className="accordion" id="faqAccordion">
                    {[
                      {
                        q: "How soon can I book a ritual?",
                        a: "You can book rituals up to 3 months in advance. For urgent requests, please call our support number."
                      },
                      {
                        q: "Do you provide puja materials?",
                        a: "Yes, we provide all necessary puja materials. No need to arrange anything separately."
                      },
                      {
                        q: "Can I cancel or reschedule?",
                        a: "Yes, you can cancel or reschedule up to 24 hours before the ritual time."
                      },
                      {
                        q: "How are priests assigned?",
                        a: "We assign priests based on ritual type, location, and their specialization for best results."
                      },
                    ].map((faq, index) => (
                      <div className="accordion-item border-0" key={index}>
                        <h6 className="accordion-header">
                          <button
                            className="accordion-button collapsed bg-light"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#faq${index}`}
                          >
                            {faq.q}
                          </button>
                        </h6>
                        <div id={`faq${index}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                          <div className="accordion-body">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    ))}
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