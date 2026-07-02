function Offers() {
  return (
    <div className="offers-page">

      <div className="offer-banner-main">
        <h1>🎉 SmartBus Special Offers</h1>
        <p>
          Save more on every journey with exclusive deals
        </p>
      </div>

      <div className="offer-card">
        <h2>🎁 First Booking Offer</h2>
        <p>
          Get 20% OFF on your first bus booking.
        </p>
        <h3>Code: FIRST20</h3>
        <button>Claim Offer</button>
      </div>

      <div className="offer-card">
        <h2>💳 Bank Offer</h2>
        <p>
          Flat ₹100 OFF on bookings above ₹500.
        </p>
        <h3>Code: SBI100</h3>
        <button>Use Offer</button>
      </div>

      <div className="offer-card">
        <h2>🚌 Weekend Special</h2>
        <p>
          Enjoy 15% OFF on Friday and Saturday trips.
        </p>
        <h3>Code: WEEKEND15</h3>
        <button>Book Now</button>
      </div>

      <div className="offer-card">
        <h2>👨‍🎓 Student Discount</h2>
        <p>
          Students can get up to 10% OFF with valid ID.
        </p>
        <h3>Code: STUDENT10</h3>
        <button>Verify Now</button>
      </div>

      <div className="offer-card">
        <h2>🔥 Mega Summer Sale</h2>
        <p>
          Save up to ₹500 on selected routes.
        </p>
        <h3>Code: SUMMER500</h3>
        <button>Grab Deal</button>
      </div>

    </div>
  );
}

export default Offers;