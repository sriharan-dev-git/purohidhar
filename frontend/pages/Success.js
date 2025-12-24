import { useParams } from "react-router-dom";

export default function Success() {
  const { id } = useParams();

  return (
    <div className="container mt-5 text-center">
      <h2 className="section-title">Booking Confirmed 🎉</h2>
      <p>Your Booking ID: {id}</p>
    </div>
  );
}
