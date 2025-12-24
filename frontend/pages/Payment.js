import { useParams, useNavigate } from "react-router-dom";
import { API } from "../api/api";
import Navbar from "../components/Navbar";

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const payNow = async () => {
    await API.post("/complete-payment.php", {
      booking_id: id,
    });
    navigate("/success/" + id);
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5 pt-5 text-center">
        <h3>Secure Payment</h3>
        <button className="btn btn-theme mt-4" onClick={payNow}>
          Pay & Confirm
        </button>
      </div>
    </>
  );
}
