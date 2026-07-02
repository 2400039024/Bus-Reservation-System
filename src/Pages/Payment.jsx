import { useNavigate } from "react-router-dom";

function Payment() {

  const navigate = useNavigate();

  const fare = 450;

  const handlePayment = () => {
    alert("Payment Successful ✅");
    navigate("/ticket");
  };

  return (
    <div className="payment-page">

      <h1>Payment</h1>

      <div className="payment-card">

        <h2>Total Fare</h2>

        <h1>₹{fare}</h1>

        <h3>Select Payment Method</h3>

        <div className="methods">
          <button>UPI</button>
          <button>Card</button>
          <button>Net Banking</button>
        </div>

        <button
          className="pay-btn"
          onClick={handlePayment}
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}

export default Payment;