import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { API } from "../api/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    booking_date: "",
    time_slot: "",
    details: "",
    materials: "user",
    location: "",
    payment_type: "online",
    payment_method: "upi",
  });

  const submitBooking = async () => {
    const res = await API.post("/create-booking.php", {
      ritual_id: id,
      ...form,
      amount: 6000,
    });

    navigate("/payment/" + res.data.booking_id);
  };

  return (
    <>
      <Navbar />

      <section className="container mt-5 pt-5">
        <h2 className="section-title">Book Ritual</h2>

        <input type="date" className="form-control mt-3"
          onChange={e => setForm({...form, booking_date:e.target.value})} />

        <select className="form-control mt-3"
          onChange={e => setForm({...form, time_slot:e.target.value})}>
          <option value="">Select Time Slot</option>
          <option>6 AM - 8 AM</option>
          <option>9 AM - 11 AM</option>
        </select>

        <input className="form-control mt-3"
          placeholder="Location"
          onChange={e => setForm({...form, location:e.target.value})} />

        <button className="btn btn-theme mt-4" onClick={submitBooking}>
          Proceed to Payment
        </button>
      </section>

      <Footer />
    </>
  );
}
