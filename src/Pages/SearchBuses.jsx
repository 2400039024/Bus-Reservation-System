import { useState } from "react";
import buses from "../Data/buses";
import BusCard from "../Components/BusCard";

function SearchBuses() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const filteredBuses = buses.filter(
    (bus) =>
      bus.from.toLowerCase().includes(from.toLowerCase()) &&
      bus.to.toLowerCase().includes(to.toLowerCase())
  );

  return (
    <div className="search-page">

      <div className="search-container">

        <div className="filters">

          <h2>Filters</h2>

          <h4>Bus Type</h4>

          <label>
            <input type="checkbox" /> AC
          </label>

          <label>
            <input type="checkbox" /> Sleeper
          </label>

          <label>
            <input type="checkbox" /> Seater
          </label>

          <h4>Departure</h4>

          <label>
            <input type="checkbox" /> Morning
          </label>

          <label>
            <input type="checkbox" /> Evening
          </label>

          <label>
            <input type="checkbox" /> Night
          </label>

        </div>

        <div className="results">

          <div className="search-box">

            <input
              type="text"
              placeholder="From City"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />

            <input
              type="text"
              placeholder="To City"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />

            <input type="date" />

            <button>Search</button>

          </div>

          <div className="offer-banner">
            🎉 Flat 20% OFF on First Booking
          </div>

          {filteredBuses.map((bus) => (
            <BusCard key={bus.id} bus={bus} />
          ))}

        </div>

      </div>

    </div>
  );
}

export default SearchBuses;