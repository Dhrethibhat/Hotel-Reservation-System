import { useState } from "react";

import Hotel from "../components/Hotel";
import Guest from "../components/Guest";
import Room from "../components/Room";
import Staff from "../components/Staff";
import Reservation from "../components/Reservation";
import Payment from "../components/Payment";

function Dashboard() {
  const [page, setPage] = useState("hotel");

  return (
    <div>
      <h1>Hotel Reservation System</h1>

      <div>
        <button onClick={() => setPage("hotel")}>Hotel</button>
        <button onClick={() => setPage("guest")}>Guest</button>
        <button onClick={() => setPage("room")}>Room</button>
        <button onClick={() => setPage("staff")}>Staff</button>
        <button onClick={() => setPage("reservation")}>Reservation</button>
        <button onClick={() => setPage("payment")}>Payment</button>
      </div>

      <div className="dashboard">
        {page === "hotel" && <Hotel />}
        {page === "guest" && <Guest />}
        {page === "room" && <Room />}
        {page === "staff" && <Staff />}
        {page === "reservation" && <Reservation />}
        {page === "payment" && <Payment />}
      </div>
    </div>
  );
}

export default Dashboard;