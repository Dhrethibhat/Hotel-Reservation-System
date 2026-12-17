import { useState, useEffect } from "react";
import API from "../api/api";

function Staff() {
  const [staffList, setStaffList] = useState([]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [phone_no, setPhone] = useState("");
  const [salary, setSalary] = useState("");

  const loadStaff = async () => {
    const res = await API.get("/staff");
    setStaffList(res.data);
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const addStaff = async () => {
    await API.post("/staff", {
      name,
      role,
      phone_no,
      salary,
      hotel_id: 1
    });

    setName("");
    setRole("");
    setPhone("");
    setSalary("");

    loadStaff();
  };

  return (
    <div className="card">
      <h2>👨‍💼 Staff Management</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        placeholder="Phone No"
        value={phone_no}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        placeholder="Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <button onClick={addStaff}>Add Staff</button>

      <hr />

      {staffList.map((s) => (
        <p key={s.staff_id}>
          {s.name} - {s.role} - ₹{s.salary}
        </p>
      ))}
    </div>
  );
}

export default Staff;