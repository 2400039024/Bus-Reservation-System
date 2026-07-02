import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PassengerForm() {
  const navigate = useNavigate();

  const [passenger, setPassenger] = useState({
    name: "",
    age: "",
    gender: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setPassenger({
      ...passenger,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !passenger.name ||
      !passenger.age ||
      !passenger.gender ||
      !passenger.mobile
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "passenger",
      JSON.stringify(passenger)
    );

    navigate("/payment");
  };

  return (
    <form onSubmit={handleSubmit} className="passenger-form">

      <input
        type="text"
        name="name"
        placeholder="Passenger Name"
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        onChange={handleChange}
      />

      <select
        name="gender"
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        type="tel"
        name="mobile"
        placeholder="Mobile Number"
        onChange={handleChange}
      />

      <button type="submit">
        Continue To Payment
      </button>

    </form>
  );
}

export default PassengerForm;