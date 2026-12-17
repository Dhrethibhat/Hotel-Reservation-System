import { useState, useEffect } from "react";
import API from "../api/api";

function Guest() {
  const [guests, setGuests] = useState([]);

  const [guest_name, setName] = useState("");
  const [phone_no, setPhoneNo] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  // GET guests
  const loadGuests = async () => {
    const res = await API.get("/guest");
    setGuests(res.data);
  };

  useEffect(() => {
    loadGuests();
  }, []);

  // ADD guest
  const addGuest = async () => {
    await API.post("/guest", {
      guest_name,
      phone_no,
      email,
      address
    });

    setName("");
    setPhoneNo("");
    setEmail("");
    setAddress("");

    loadGuests();
  };

  return (
    <div className="card">
      <h2>👤 Guest Management</h2>

      <input placeholder="Name" value={guest_name}
        onChange={(e) => setName(e.target.value)} />

      <input placeholder="Phone No" value={phone_no}
        onChange={(e) => setPhoneNo(e.target.value)} />

      <input placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} />

      <input placeholder="Address" value={address}
        onChange={(e) => setAddress(e.target.value)} />

      <button onClick={addGuest}>Add Guest</button>

      <hr />

      <h3>Guest List</h3>
      {guests.map((g) => (
        <p key={g.guest_id}>
          {g.guest_name} - {g.phone_no}
        </p>
      ))}
    </div>
  );
}

export default Guest;