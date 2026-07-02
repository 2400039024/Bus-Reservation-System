import { Link } from "react-router-dom";

function BusCard({ bus }) {
  return (
    <div className="bus-card">

      <div className="bus-top">

        <div>
          <h2>{bus.name}</h2>
          <p>⭐ 4.8 Excellent</p>
          <p>❄ AC Sleeper</p>
        </div>

        <div className="price">
          ₹{bus.price}
        </div>

      </div>

      <div className="journey">

        <div>
          <h3>10:00 PM</h3>
          <p>{bus.from}</p>
        </div>

        <div>
          ─────── 8h ───────
        </div>

        <div>
          <h3>06:00 AM</h3>
          <p>{bus.to}</p>
        </div>

      </div>

      <div className="bus-footer">

        <p>💺 {bus.seats} Seats Left</p>

        <Link to="/seats">
          <button className="book-btn">
            View Seats
          </button>
        </Link>

      </div>

    </div>
  );
}

export default BusCard;