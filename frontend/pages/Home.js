import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="container mt-5 pt-5 text-center">
        <h1 className="section-title">Book Trusted Purohidhar Services</h1>
        <p className="mt-3">
          Marriage • Naming Ceremony • House Warming • All Vedic Rituals
        </p>

        <Link to="/rituals" className="btn btn-theme mt-4 px-5">
          View Rituals
        </Link>
      </section>

      <Footer />
    </>
  );
}
