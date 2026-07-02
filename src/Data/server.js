const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/busbooking");

// Booking Schema
const bookingSchema = new mongoose.Schema({
  seatId: String,
  passengerName: String,
  phone: String,
  date: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", bookingSchema);

/* ------------------- APIs ------------------- */

// Get booked seats
app.get("/booked-seats", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings.map(b => b.seatId));
});

// Book seat
app.post("/book-seat", async (req, res) => {
  const { seatId, passengerName, phone } = req.body;

  const exists = await Booking.findOne({ seatId });
  if (exists) {
    return res.json({ message: "Seat already booked" });
  }

  const booking = new Booking({ seatId, passengerName, phone });
  await booking.save();

  res.json({ message: "Booking successful" });
});

app.listen(5000, () => console.log("Server running on port 5000"));