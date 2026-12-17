import { useState, useEffect } from "react";
import API from "../api/api";

function Reservation() {
  const [reservations, setReservations] = useState([]);
  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [guest_id, setGuestId] = useState("");
  const [room_id, setRoomId] = useState("");
  const [booking_date, setBookingDate] = useState("");
  const [check_in_date, setCheckIn] = useState("");
  const [check_out_date, setCheckOut] = useState("");

  // LOAD DATA
  const loadReservations = async () => {
    const res = await API.get("/reservation");
    setReservations(res.data);
  };

  const loadGuests = async () => {
    const res = await API.get("/guest");
    setGuests(res.data);
  };

  const loadRooms = async () => {
    const res = await API.get("/room");
    setRooms(res.data);
  };

  useEffect(() => {
    loadReservations();
    loadGuests();
    loadRooms();
  }, []);

  // ADD RESERVATION
  const addReservation = async () => {
    await API.post("/reservation", {
      guest_id,
      room_id,
      booking_date,
      check_in_date,
      check_out_date,
    });

    setGuestId("");
    setRoomId("");
    setBookingDate("");
    setCheckIn("");
    setCheckOut("");

    loadReservations();
  };

  return (
    <div className="card">
      <h2>📅 Reservation Management</h2>

      {/* GUEST DROPDOWN */}
      <select value={guest_id} onChange={(e) => setGuestId(e.target.value)}>
        <option value="">Select Guest</option>
        {guests.map((g) => (
          <option key={g.guest_id} value={g.guest_id}>
            {g.guest_name}
          </option>
        ))}
      </select>

      {/* ROOM DROPDOWN */}
      <select value={room_id} onChange={(e) => setRoomId(e.target.value)}>
        <option value="">Select Room</option>
        {rooms
  .filter((r) => r.status === "Available")
  .map((r) => (
    <option key={r.room_id} value={r.room_id}>
      Room {r.room_no} - {r.room_type}
    </option>
))}
      </select>

      {/* DATES */}
      <input
        type="date"
        value={booking_date}
        onChange={(e) => setBookingDate(e.target.value)}
      />

      <input
        type="date"
        value={check_in_date}
        onChange={(e) => setCheckIn(e.target.value)}
      />

      <input
        type="date"
        value={check_out_date}
        onChange={(e) => setCheckOut(e.target.value)}
      />

      <button onClick={addReservation}>Book Room</button>

      <hr />

      {/* LIST */}
      {reservations.map((r) => {

  const guest = guests.find(
    (g) => g.guest_id == r.guest_id
  );

  const room = rooms.find(
    (ro) => ro.room_id == r.room_id
  );

  return (
    <p key={r.reservation_id}>
      {guest?.guest_name} | Room {room?.room_no} |
      {new Date(r.check_in_date).toISOString().split("T")[0]}
      {" → "}
      {new Date(r.check_out_date).toISOString().split("T")[0]}
    </p>
  );
})}
    </div>
  );
}

export default Reservation;