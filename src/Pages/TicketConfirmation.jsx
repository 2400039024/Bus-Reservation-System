function TicketConfirmation() {

  const passenger =
    JSON.parse(localStorage.getItem("passenger")) || {};

  return (
    <div className="ticket-container">
      <div className="ticket">

        <h1>🎫 BUS TICKET</h1>

        <p><strong>Name:</strong> {passenger.name}</p>
        <p><strong>Age:</strong> {passenger.age}</p>
        <p><strong>Gender:</strong> {passenger.gender}</p>
        <p><strong>Mobile:</strong> {passenger.mobile}</p>

        <p><strong>Bus:</strong> APSRTC Super Luxury</p>
        <p><strong>Route:</strong> Vijayawada ➜ Hyderabad</p>
        <p><strong>Fare:</strong> ₹450</p>

        <h2 className="confirmed">
          ✅ BOOKING CONFIRMED
        </h2>

      </div>
    </div>
  );
}

export default TicketConfirmation;