import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function Passenger() {
  const location = useLocation();
  const seat = location.state?.seat;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const bookSeat = async () => {
    await axios.post("http://localhost:5000/book-seat", {
      seatId: seat,
      passengerName: name,
      phone
    });

    alert("Booking Confirmed 🎉");
  };

  return (
    <div>
      <h2>Passenger Details</h2>
      <p>Seat: {seat}</p>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Phone" onChange={e => setPhone(e.target.value)} />

      <button onClick={bookSeat}>Confirm Booking</button>
    </div>
  );
}

export default Passenger;