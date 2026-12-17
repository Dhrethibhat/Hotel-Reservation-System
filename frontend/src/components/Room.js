import { useState, useEffect } from "react";
import API from "../api/api";

function Room() {
  const [rooms, setRooms] = useState([]);

  const [room_no, setRoomNo] = useState("");
  const [room_type, setRoomType] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Available");

  // GET rooms
  const loadRooms = async () => {
    const res = await API.get("/room");
    setRooms(res.data);
  };

  useEffect(() => {
    loadRooms();
  }, []);

  // ADD room
  const addRoom = async () => {
    try {
      await API.post("/room", {
        room_no,
        room_type,
        price,
        status,
        hotel_id: 1,
      });

      alert("Room Added Successfully");

      setRoomNo("");
      setRoomType("");
      setPrice("");
      setStatus("Available");

      loadRooms();
    } catch (err) {
      alert("Room Number Already Exists");
    }
  };

  return (
    <div className="card">
      <h2>🛏️ Room Management</h2>

      <input
        placeholder="Room No"
        value={room_no}
        onChange={(e) => setRoomNo(e.target.value)}
      />

      <input
        placeholder="Room Type"
        value={room_type}
        onChange={(e) => setRoomType(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Available</option>
        <option>Booked</option>
      </select>

      <button onClick={addRoom}>Add Room</button>

      <hr />

      {rooms.map((r) => (
        <p key={r.room_id}>
          {r.room_no} - {r.room_type} - ₹{r.price} - {r.status}
        </p>
      ))}
    </div>
  );
}

export default Room;