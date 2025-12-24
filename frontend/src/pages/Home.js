import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="container mt-5 pt-5 text-center">
        <h1 className="section-title">
          Book Trusted Purohidhar Services
        </h1>
        <p className="mt-3">
          Marriage • Naming Ceremony • House Warming • All Vedic Rituals
        </p>

        <Link to="/rituals" className="btn btn-theme mt-4 px-5">
          View Rituals
        </Link>
      </section>

      {/* WHY PUROHIDHAR */}
      <section className="container mt-5">
        <div className="row text-center">
          <div className="col-md-3">
            <h5>Experienced Purohithars</h5>
            <p>Verified & Vedic trained purohithars</p>
          </div>
          <div className="col-md-3">
            <h5>Correct Muhurtham</h5>
            <p>Astrology-based date & time selection</p>
          </div>
          <div className="col-md-3">
            <h5>Transparent Pricing</h5>
            <p>No hidden charges</p>
          </div>
          <div className="col-md-3">
            <h5>Easy Booking</h5>
            <p>Simple online booking process</p>
          </div>
        </div>
      </section>

      {/* RITUAL CATEGORIES */}
      <section className="container mt-5">
        <h3 className="text-center mb-4">Ritual Categories</h3>

        <div className="row">
          {[
            "Marriage Rituals",
            "House Warming",
            "Naming Ceremony",
            "Upanayanam",
            "Annual Poojas",
            "Special Homams",
          ].map((item, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card p-4 text-center h-100">
                <h5>{item}</h5>
                <p className="mt-2">
                  Traditional rituals performed as per Vedic standards
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TOP RATED PUROHITHARS */}
      <section className="container mt-5">
        <h3 className="text-center mb-4">
          Top Rated Purohithars
        </h3>

        <div className="row">
          {[1, 2, 3].map((i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card p-4 text-center h-100">
                <h5>Purohithar {i}</h5>
                <p className="mb-1">Experience: 10+ Years</p>
                <p className="mb-1">Language: Tamil, Sanskrit</p>
                <p className="mb-2">⭐ 4.8 Rating</p>
                <Link
                  to="/book"
                  className="btn btn-outline-light btn-sm"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE LOCATIONS */}
      <section className="container mt-5">
        <h3 className="text-center mb-4">
          Services Available In
        </h3>

        <div className="row text-center">
          {[
            "Chennai",
            "Coimbatore",
            "Madurai",
            "Trichy",
            "Salem",
            "Erode",
          ].map((city, i) => (
            <div className="col-md-2 col-6 mb-3" key={i}>
              <div className="card p-3">{city}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container mt-5">
        <h3 className="text-center mb-4">
          How Purohidhar Works
        </h3>

        <div className="row text-center">
          <div className="col-md-3">
            <h6>Select Ritual</h6>
            <p>Choose required ceremony</p>
          </div>
          <div className="col-md-3">
            <h6>Pick Date & Time</h6>
            <p>Select muhurtham slot</p>
          </div>
          <div className="col-md-3">
            <h6>Confirm Booking</h6>
            <p>Choose payment method</p>
          </div>
          <div className="col-md-3">
            <h6>Ritual Performed</h6>
            <p>Purohithar arrives on time</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mt-5 mb-5">
        <h3 className="text-center mb-4">
          Devotee Testimonials
        </h3>

        <div className="row">
          {[1, 2, 3].map((i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card p-4 h-100">
                <p>
                  "Excellent service, rituals done properly
                  with full devotion."
                </p>
                <p className="fw-bold mt-2">
                  – Devotee {i}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
