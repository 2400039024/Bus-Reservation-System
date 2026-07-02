function MyBookings() {

  const passenger =
    JSON.parse(localStorage.getItem("passenger")) || {};

  return (
    <div className="bookings-page">

      <h1>📖 My Bookings</h1>

      <div className="booking-card">

        <div className="booking-header">

          <div>
            <h2>🚌 APSRTC Super Luxury</h2>
            <p className="booking-id">
              Booking ID: SB2026001
            </p>
          </div>

          <span className="status">
            Confirmed ✅
          </span>

        </div>

        <div className="booking-details">

          <p>
            👤 <strong>Passenger:</strong> {passenger.name}
          </p>

          <p>
            📍 <strong>Route:</strong>
            Vijayawada ➜ Hyderabad
          </p>

          <p>
            🕒 <strong>Timing:</strong>
            10:00 PM - 06:00 AM
          </p>

          <p>
            💺 <strong>Seat:</strong> A5
          </p>

          <p>
            💰 <strong>Fare:</strong> ₹450
          </p>

        </div>

        <div className="booking-buttons">

          <button className="view-btn">
            🎫 View Ticket
          </button>

          <button className="download-btn">
            ⬇ Download
          </button>

        </div>

      </div>

    </div>
  );
}

export default MyBookings;