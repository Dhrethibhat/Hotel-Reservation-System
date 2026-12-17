import { useState, useEffect } from "react";
import API from "../api/api";

function Payment() {
  const [payments, setPayments] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [reservation_id, setReservationId] = useState("");
  const [payment_mode, setPaymentMode] = useState("UPI");
  const [payment_date, setPaymentDate] = useState("");
  const [amount, setAmount] = useState("");

  // LOAD DATA
  const loadPayments = async () => {
    const res = await API.get("/payment");
    setPayments(res.data);
  };

  const loadReservations = async () => {
    const res = await API.get("/reservation");
    setReservations(res.data);
  };

  useEffect(() => {
    loadPayments();
    loadReservations();
  }, []);

  // ADD PAYMENT
  const addPayment = async () => {
    await API.post("/payment", {
      reservation_id,
      payment_mode,
      payment_date,
      amount,
    });

    setReservationId("");
    setPaymentMode("UPI");
    setPaymentDate("");
    setAmount("");

    loadPayments();
  };

  return (
    <div className="card">
      <h2>💳 Payment Management</h2>

      {/* RESERVATION SELECT */}
      <select
        value={reservation_id}
        onChange={(e) => setReservationId(e.target.value)}
      >
        <option value="">Select Reservation</option>
        {reservations.map((r) => (
          <option key={r.reservation_id} value={r.reservation_id}>
            Reservation {r.reservation_id} | Guest {r.guest_id} | Room {r.room_id}
          </option>
        ))}
      </select>

      {/* PAYMENT MODE */}
      <select
        value={payment_mode}
        onChange={(e) => setPaymentMode(e.target.value)}
      >
        <option>UPI</option>
        <option>Cash</option>
        <option>Card</option>
      </select>

      {/* DATE */}
      <input
        type="date"
        value={payment_date}
        onChange={(e) => setPaymentDate(e.target.value)}
      />

      {/* AMOUNT */}
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addPayment}>Make Payment</button>

      <hr />

      {/* LIST */}
      {payments.map((p) => (
        <p key={p.payment_id}>
          Reservation {p.reservation_id} | {p.payment_mode} | ₹{p.amount}
        </p>
      ))}
    </div>
  );
}

export default Payment;