import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SeatSelection() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const booked = ["L2", "U3", "R1"];

  const leftSeats = [
    ["L1", "U1"],
    ["L2", "U2"],
    ["L3", "U3"],
  ];

  const rightSeats = [
    ["R1", "UR1"],
    ["R2", "UR2"],
    ["R3", "UR3"],
  ];

  const handleClick = (seat) => {
    if (booked.includes(seat)) return;
    setSelected(selected === seat ? null : seat);
  };

  const renderBlock = (pair) =>
    pair.map((seat) => {
      const isUpper = seat.startsWith("U") || seat.startsWith("UR");
      const isBooked = booked.includes(seat);
      const isSelected = selected === seat;

      return (
        <div
          key={seat}
          onClick={() => handleClick(seat)}
          className={`seat ${isUpper ? "upper" : "lower"} 
          ${isBooked ? "booked" : ""} 
          ${isSelected ? "selected" : ""}`}
        >
          {seat}
        </div>
      );
    });

  return (
    <div className="bus-wrapper">

      <h2>🚌 Select Sleeper Berth</h2>

      <div className="driver">🚍 Driver</div>

      <div className="bus">

        {/* LEFT SIDE */}
        <div className="column">
          {leftSeats.map((pair, i) => (
            <div className="stack" key={i}>
              {renderBlock(pair)}
            </div>
          ))}
        </div>

        {/* AISLE */}
        <div className="aisle"></div>

        {/* RIGHT SIDE */}
        <div className="column">
          {rightSeats.map((pair, i) => (
            <div className="stack" key={i}>
              {renderBlock(pair)}
            </div>
          ))}
        </div>

      </div>

      <button
        disabled={!selected}
        onClick={() => navigate("/passenger", { state: { seat: selected } })}
      >
        Continue
      </button>

    </div>
  );
}

export default SeatSelection;