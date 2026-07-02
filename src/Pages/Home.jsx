function Home() {
  return (
    <div className="home">

      <section className="hero">
        <h1>🚌 SmartBus Reservation System</h1>

        <p>
          Book Bus Tickets Anytime, Anywhere
        </p>

        <button className="hero-btn">
          Search Buses
        </button>
      </section>

      <section className="stats">

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Daily Bookings</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Routes</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Luxury Buses</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Support</p>
        </div>

      </section>

      <section className="services">

        <div className="service-card">
          <h2>🎫 Instant Booking</h2>
          <p>Book tickets in seconds.</p>
        </div>

        <div className="service-card">
          <h2>💺 Live Seats</h2>
          <p>Check real-time seat availability.</p>
        </div>

        <div className="service-card">
          <h2>💳 Secure Payment</h2>
          <p>Safe & trusted transactions.</p>
        </div>

      </section>

    </div>
  );
}

export default Home;