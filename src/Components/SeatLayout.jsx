import { useState } from "react";

function SeatLayout() {

  const seats = Array.from({ length: 40 }, (_, i) => i + 1);

  const [selectedSeats, setSelectedSeats] = useState([]);

  const bookedSeats = [3, 7, 12, 18, 25, 31];

  const handleSeatClick = (seat) => {

    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  return (
    <div>

      <h2>Select Your Seat</h2>

      <div className="seat-grid">

        {seats.map((seat) => (

          <button
            key={seat}
            onClick={() => handleSeatClick(seat)}
            className={
              bookedSeats.includes(seat)
                ? "seat booked"
                : selectedSeats.includes(seat)
                ? "seat selected"
                : "seat"
            }
          >
            {seat}
          </button>

        ))}

      </div>

      <div className="seat-info">
        <p>Selected Seats: {selectedSeats.join(", ")}</p>
      </div>

    </div>
  );
}

export default SeatLayout;