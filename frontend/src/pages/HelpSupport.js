// pages/HelpSupport.js
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function HelpSupport() {
  const [activeTab, setActiveTab] = useState('contact');

  const faqs = [
    {
      question: "How do I book a ritual?",
      answer: "Go to Rituals page, select a ritual, choose date/time, provide address, and make payment."
    },
    {
      question: "Can I cancel a booking?",
      answer: "Yes, you can cancel from My Bookings page up to 24 hours before the scheduled time."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept Credit/Debit cards, UPI, Net Banking, and sometimes cash payments."
    },
    {
      question: "How do I contact the Purohidhar?",
      answer: "After booking confirmation, you'll receive Purohidhar's contact details via SMS/Email."
    }
  ];

  return (
    <>
      <Navbar />
      
      <div className="container py-5">
        <h1 className="mb-4">Help & Support</h1>
        
        {/* Tabs */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveTab('contact')}
            >
              📞 Contact Us
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveTab('faq')}
            >
              ❓ FAQ
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'report' ? 'active' : ''}`}
              onClick={() => setActiveTab('report')}
            >
              🐛 Report Issue
            </button>
          </li>
        </ul>
        
        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'contact' && (
            <div className="card">
              <div className="card-body">
                <h3 className="card-title mb-4">Contact Information</h3>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="card h-100 border-0 bg-light">
                      <div className="card-body text-center">
                        <div className="display-4 mb-3">📞</div>
                        <h5>Phone Support</h5>
                        <p className="text-muted">Call us for immediate assistance</p>
                        <a href="tel:+911234567890" className="btn btn-warning">
                          Call: +91 1234567890
                        </a>
                        <p className="mt-2 small">Mon-Sat: 9 AM - 6 PM</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-4">
                    <div className="card h-100 border-0 bg-light">
                      <div className="card-body text-center">
                        <div className="display-4 mb-3">✉️</div>
                        <h5>Email Support</h5>
                        <p className="text-muted">Send us an email for detailed queries</p>
                        <a href="mailto:support@purohidhar.com" className="btn btn-warning">
                          Email: support@purohidhar.com
                        </a>
                        <p className="mt-2 small">Response within 24 hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'faq' && (
            <div className="card">
              <div className="card-body">
                <h3 className="card-title mb-4">Frequently Asked Questions</h3>
                <div className="accordion" id="faqAccordion">
                  {faqs.map((faq, index) => (
                    <div className="accordion-item" key={index}>
                      <h2 className="accordion-header">
                        <button 
                          className="accordion-button" 
                          type="button" 
                          data-bs-toggle="collapse" 
                          data-bs-target={`#faq${index}`}
                        >
                          {faq.question}
                        </button>
                      </h2>
                      <div 
                        id={`faq${index}`} 
                        className="accordion-collapse collapse show"
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'report' && (
            <div className="card">
              <div className="card-body">
                <h3 className="card-title mb-4">Report an Issue</h3>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Issue Type</label>
                    <select className="form-select">
                      <option>Technical Issue</option>
                      <option>Booking Problem</option>
                      <option>Payment Issue</option>
                      <option>Other</option>
                    </select>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea 
                      className="form-control" 
                      rows="5" 
                      placeholder="Please describe your issue in detail..."
                    ></textarea>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      placeholder="Your email for follow-up"
                    />
                  </div>
                  
                  <button type="submit" className="btn btn-warning">
                    Submit Report
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}