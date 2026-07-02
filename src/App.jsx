import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import SearchBuses from "./Pages/SearchBuses";
import PassengerDetails from "./Pages/PassengerDetails";
import Payment from "./Pages/Payment";
import TicketConfirmation from "./Pages/TicketConfirmation";
import MyBookings from "./Pages/MyBookings";
import Offers from "./Pages/Offers";
import SeatSelection from "./Pages/SeatSelection";
import Contact from "./Pages/Contact";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route
  path="/ticket"
  element={<TicketConfirmation />}
/>

<Route
  path="/bookings"
  element={<MyBookings />}
/>
        <Route
  path="/passenger"
  element={<PassengerDetails />}
/>

<Route
  path="/payment"
  element={<Payment />}
/>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers" element={<Offers />} />
<Route path="/contact" element={<Contact />} />
        <Route path="/search" element={<SearchBuses />} />
        <Route path="/seats" element={<SeatSelection />} />
      </Routes>
      

      <Footer />

    </BrowserRouter>
  );
}

export default App;