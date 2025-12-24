import { useEffect, useState } from "react";
import { API } from "../api/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function Rituals() {
  const [rituals, setRituals] = useState([]);

  useEffect(() => {
    API.get("/get-rituals.php").then(res => {
      setRituals(res.data.rituals);
    });
  }, []);

  return (
    <>
      <Navbar />

      <section className="container mt-5 pt-5">
        <h2 className="section-title text-center">Available Rituals</h2>

        <div className="row mt-4">
          {rituals.map(r => (
            <div className="col-md-4 mb-4" key={r.id}>
              <div className="card p-3">
                <h5>{r.name}</h5>
                <p>{r.description}</p>
                <p><strong>₹ {r.price}</strong></p>
                <Link to={`/booking/${r.id}`} className="btn btn-theme">
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
