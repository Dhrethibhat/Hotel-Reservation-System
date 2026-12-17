const express = require("express");
const cors = require("cors");

const db = require("./db");

const hotelRoutes = require("./routes/hotelRoutes");
const guestRoutes = require("./routes/guestRoutes");
const roomRoutes = require("./routes/roomRoutes");
const staffRoutes = require("./routes/staffRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use("/hotel", hotelRoutes);
app.use("/guest", guestRoutes);
app.use("/room", roomRoutes);
app.use("/staff", staffRoutes);
app.use("/reservation", reservationRoutes);
app.use("/payment", paymentRoutes);

app.get("/",(req,res)=>{
    res.send("Hotel Reservation Backend Running");
})

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});