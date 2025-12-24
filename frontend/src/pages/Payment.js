import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { API } from "../api/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [paymentDetails, setPaymentDetails] = useState({
    upi_id: "",
    card_number: "",
    card_holder: "",
    expiry_date: "",
    cvv: "",
    bank_name: "",
  });

  // Get token from localStorage for authentication
  const getToken = () => {
    return localStorage.getItem("token") || "";
  };

  useEffect(() => {
    const fetchBooking = async () => {
      if (!id) {
        setError("No booking ID provided");
        setLoading(false);
        navigate("/rituals");
        return;
      }

      const token = getToken();
      if (!token) {
        setError("Please login to continue");
        setLoading(false);
        alert("Please login to continue with payment");
        navigate("/login");
        return;
      }

      try {
        console.log("Fetching booking with ID:", id);
        const res = await API.get(`/get-booking.php?id=${id}`);
        console.log("Booking API response:", res.data);
        
        if (res.data && res.data.success && res.data.booking) {
          setBooking(res.data.booking);
        } else {
          const errorMsg = res.data?.message || "Booking not found";
          setError(errorMsg);
          alert(errorMsg);
          navigate("/my-bookings");
        }
      } catch (error) {
        console.error("Error fetching booking:", error);
        setError("Failed to load booking details");
        alert("Failed to load booking details. Please try again.");
        navigate("/rituals");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id, navigate]);

  const handlePayment = async () => {
    // Check authentication
    const token = getToken();
    if (!token) {
      alert("Please login to make payment");
      navigate("/login");
      return;
    }

    // Validation
    if (paymentMethod === "upi" && !paymentDetails.upi_id) {
      alert("Please enter UPI ID");
      return;
    }

    if (paymentMethod === "card") {
      if (!paymentDetails.card_number || paymentDetails.card_number.length !== 16) {
        alert("Please enter valid 16-digit card number");
        return;
      }
      if (!paymentDetails.card_holder) {
        alert("Please enter card holder name");
        return;
      }
      if (!paymentDetails.expiry_date) {
        alert("Please enter expiry date");
        return;
      }
      if (!paymentDetails.cvv || paymentDetails.cvv.length !== 3) {
        alert("Please enter valid 3-digit CVV");
        return;
      }
    }

    if (paymentMethod === "netbanking" && !paymentDetails.bank_name) {
      alert("Please select bank");
      return;
    }

    try {
      console.log("Processing payment for booking ID:", id);
      console.log("Payment method:", paymentMethod);
      
      const paymentData = {
        booking_id: id,
        payment_method: paymentMethod,
        payment_details: paymentDetails,
        amount: booking?.amount
      };
      
      console.log("Payment data:", paymentData);

      const res = await API.post("/complete-payment.php", paymentData);
      console.log("Payment API response:", res.data);

      if (res.data && res.data.success) {
        alert("Payment successful!");
        navigate("/success/" + id);
      } else {
        const errorMsg = res.data?.message || "Payment failed. Please try again.";
        alert("Payment failed: " + errorMsg);
        setError(errorMsg);
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please check your connection and try again.");
      setError("Payment failed: " + error.message);
    }
  };

  const banks = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
    "Kotak Mahindra Bank",
    "Punjab National Bank",
  ];

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5 text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading payment details...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 pt-5">
          <div className="alert alert-warning">
            Booking details not available. Please try booking again.
          </div>
          <button onClick={() => navigate("/rituals")} className="btn btn-warning">
            Back to Rituals
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5 pt-4">
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Error:</strong> {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}
        
        <div className="row">
          {/* Left - Summary */}
          <div className="col-md-5 mb-4">
            <div className="card shadow h-100">
              <div className="card-body">
                <h4 className="fw-bold mb-4">Booking Summary</h4>
                
                <div className="mb-4">
                  <h5 className="text-warning">{booking.ritual_name}</h5>
                  <p className="text-muted mb-1">
                    <i className="bi bi-calendar me-2"></i>
                    {booking.booking_date}
                  </p>
                  <p className="text-muted mb-1">
                    <i className="bi bi-clock me-2"></i>
                    {booking.time_slot}
                  </p>
                  <p className="mb-2">
                    <i className="bi bi-geo-alt me-2"></i>
                    <strong>Location:</strong> {booking.location || "Not specified"}
                  </p>
                  <p className="small text-muted">
                    <i className="bi bi-receipt me-2"></i>
                    Booking Ref: {booking.booking_ref}
                  </p>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-2">
                  <span>Ritual Amount:</span>
                  <span>₹ {booking.amount}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Materials & Prasad:</span>
                  <span className="text-success">Included</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Priest Service:</span>
                  <span className="text-success">Included</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total Amount:</span>
                  <span className="text-success">₹ {booking.amount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Payment */}
          <div className="col-md-7">
            <div className="card shadow">
              <div className="card-body">
                <h4 className="fw-bold mb-4">Secure Payment</h4>

                {/* Payment Methods */}
                <div className="mb-4">
                  <h6 className="fw-bold mb-3">Select Payment Method</h6>
                  <div className="row g-2">
                    {[
                      { id: "upi", label: "UPI", icon: "💳" },
                      { id: "card", label: "Card", icon: "💳" },
                      { id: "netbanking", label: "Net Banking", icon: "🏦" },
                      { id: "cash", label: "Cash", icon: "💰" },
                    ].map((method) => (
                      <div className="col-6" key={method.id}>
                        <div
                          className={`p-3 rounded border text-center cursor-pointer ${
                            paymentMethod === method.id ? "bg-warning border-warning text-white" : "bg-light"
                          }`}
                          onClick={() => setPaymentMethod(method.id)}
                        >
                          <div className="fs-4">{method.icon}</div>
                          <small>{method.label}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment Forms */}
                <div className="payment-form">
                  {paymentMethod === "upi" && (
                    <div className="mb-4">
                      <label className="form-label">UPI ID</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="username@upi"
                        value={paymentDetails.upi_id}
                        onChange={(e) =>
                          setPaymentDetails({ ...paymentDetails, upi_id: e.target.value })
                        }
                      />
                      <small className="text-muted">e.g. username@okhdfcbank, phonenumber@ybl</small>
                    </div>
                  )}

                  {paymentMethod === "card" && (
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="1234 5678 9012 3456"
                          maxLength="16"
                          value={paymentDetails.card_number}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              card_number: e.target.value.replace(/\D/g, ""),
                            })
                          }
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label">Card Holder Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="John Doe"
                          value={paymentDetails.card_holder}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              card_holder: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-3">
                        <label className="form-label">Expiry Date</label>
                        <input
                          type="month"
                          className="form-control"
                          value={paymentDetails.expiry_date}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              expiry_date: e.target.value,
                            })
                          }
                          min={new Date().toISOString().slice(0, 7)}
                        />
                      </div>
                      <div className="col-3">
                        <label className="form-label">CVV</label>
                        <input
                          type="password"
                          className="form-control"
                          placeholder="123"
                          maxLength="3"
                          value={paymentDetails.cvv}
                          onChange={(e) =>
                            setPaymentDetails({
                              ...paymentDetails,
                              cvv: e.target.value.replace(/\D/g, ""),
                            })
                          }
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="mb-4">
                      <label className="form-label">Select Bank</label>
                      <select
                        className="form-select"
                        value={paymentDetails.bank_name}
                        onChange={(e) =>
                          setPaymentDetails({ ...paymentDetails, bank_name: e.target.value })
                        }
                      >
                        <option value="">Choose your bank</option>
                        {banks.map((bank) => (
                          <option key={bank} value={bank}>
                            {bank}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {paymentMethod === "cash" && (
                    <div className="alert alert-warning">
                      <h6 className="mb-2">
                        <i className="bi bi-cash-coin me-2"></i>
                        Cash Payment Instructions
                      </h6>
                      <p className="mb-2">Pay <strong>₹{booking.amount}</strong> in cash to the priest at the ritual location.</p>
                      <p className="mb-0 small">
                        <i className="bi bi-info-circle me-1"></i>
                        Please ensure you have exact change available. The priest will provide a receipt.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <button 
                    className="btn btn-warning w-100 py-3 fw-bold fs-5" 
                    onClick={handlePayment}
                    disabled={!booking}
                  >
                    <i className="bi bi-lock-fill me-2"></i>
                    Pay ₹{booking.amount} & Confirm Booking
                  </button>
                  <div className="text-center mt-3">
                    <p className="text-muted small mb-1">
                      <i className="bi bi-shield-check me-1"></i>
                      100% Secure Payment
                    </p>
                    <p className="text-muted small">
                      <i className="bi bi-credit-card me-1"></i>
                      Your card details are encrypted with 256-bit SSL
                    </p>
                  </div>
                </div>

                <div className="alert alert-light border mt-4">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="bi bi-info-circle text-warning fs-4"></i>
                    </div>
                    <div className="ms-3">
                      <h6 className="mb-1">Important Information</h6>
                      <p className="small mb-0">
                        • Your booking will be confirmed only after successful payment<br/>
                        • You'll receive confirmation via email/SMS<br/>
                        • For cash payments, please keep the payment ready
                      </p>
                    </div>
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