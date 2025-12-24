import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API } from "../api/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Success() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await API.get(`/get-booking.php?id=${id}`);
        if (res.data && res.data.success) {
          setBooking(res.data.booking);
        }
      } catch (error) {
        console.error("Failed to fetch booking:", error);
      }
    };

    fetchBooking();
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="container mt-5 pt-5">
        <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: "600px" }}>
          <div className="card-body text-center p-5">
            <div className="display-1 text-success mb-4">✅</div>
            <h2 className="fw-bold mb-3">Booking Confirmed!</h2>
            <p className="text-muted mb-4">
              Your ritual has been successfully booked. We'll contact you soon.
            </p>

            {booking && (
              <div className="bg-light p-4 rounded-3 mb-4 text-start">
                <h5 className="fw-bold mb-3">Booking Details</h5>
                <p><strong>Booking ID:</strong> {booking.booking_id}</p>
                <p><strong>Ritual:</strong> {booking.ritual_name}</p>
                <p><strong>Date:</strong> {booking.booking_date}</p>
                <p><strong>Time:</strong> {booking.time_slot}</p>
                <p><strong>Amount Paid:</strong> ₹ {booking.amount}</p>
                <p><strong>Status:</strong> <span className="badge bg-success">Confirmed</span></p>
              </div>
            )}

            <div className="alert alert-info mb-4">
              <h6 className="fw-bold">📞 Contact Information</h6>
              <p className="mb-2">Phone: +91 9876543210</p>
              <p className="mb-0">Email: support@purohidhar.com</p>
            </div>

            <div className="d-flex gap-3 justify-content-center">
              <a href="/" className="btn btn-warning">
                Back to Home
              </a>
              <a href="/rituals" className="btn btn-outline-warning">
                Book Another Ritual
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}